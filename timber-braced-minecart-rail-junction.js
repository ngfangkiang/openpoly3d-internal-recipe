// Asset: timber_braced_minecart_rail_junction | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// 6m modular timber-braced minecart rail junction with straight main line, 90-degree curved turnout,
// heavy mine-shaft timber portal bents, iron gusset plates, manual switch stand, and hanging lantern.

export const meta = {
    id: 'timber_braced_minecart_rail_junction',
    name: 'Timber-Braced Minecart Rail Junction',
    pack: 'railway_metro_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'rail_junction', 'switch_track'],
    sceneTags: ['railway', 'minecart', 'junction', 'timber', 'mining', 'track', 'modular', 'underground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_timber', options: ['aged_timber', 'deep_coal', 'copper_vein'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.55, min: 2.20, max: 3.00, step: 0.20 },
        sleeperCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasTimberBracing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Timber Mine Junction',
            values: { colorway: 'aged_timber', accentColor: '', archHeight: 2.55, sleeperCount: 9, hasTimberBracing: true, nightMode: false }
        },
        compact_min: {
            label: 'Open-Cut Light Track',
            values: { colorway: 'aged_timber', accentColor: '', archHeight: 2.20, sleeperCount: 7, hasTimberBracing: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Copper-Vein Portal',
            values: { colorway: 'copper_vein', accentColor: '', archHeight: 3.00, sleeperCount: 11, hasTimberBracing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Deep Coal Night Shift',
            values: { colorway: 'deep_coal', accentColor: '#00E5FF', archHeight: 2.60, sleeperCount: 9, hasTimberBracing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Surface Ore Turnout',
            values: { colorway: 'copper_vein', accentColor: '#FF9E2C', archHeight: 2.40, sleeperCount: 9, hasTimberBracing: false, nightMode: false }
        }
    },
    relatedAssets: [
        'ore_laden_minecart',
        'timber_mine_straight_track',
        'wooden_mine_shaft_elevator',
        'mining_lantern_tool_rack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_timber', 'deep_coal', 'copper_vein'], 'aged_timber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.20, 3.00, 2.55);
    const sleeperCount = clampInt(options.sleeperCount, 7, 11, 9);
    const hasTimberBracing = options.hasTimberBracing !== undefined ? Boolean(options.hasTimberBracing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, sleeperCount, hasTimberBracing, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'road_track_bridge',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aged_timber: {
            floor: '#484E57',
            ballast: '#636A74',
            woodMain: '#9C6B3F',
            woodDark: '#6E4726',
            steel: '#B8C4D0',
            iron: '#3A414A',
            brass: '#D4A24C',
            signal: '#C93B4B',
            glow: '#FF9E2C'
        },
        deep_coal: {
            floor: '#32373F',
            ballast: '#454C56',
            woodMain: '#6B5340',
            woodDark: '#473629',
            steel: '#A6B4C2',
            iron: '#2C313A',
            brass: '#BFA065',
            signal: '#D9534F',
            glow: '#00E5FF'
        },
        copper_vein: {
            floor: '#534D48',
            ballast: '#70685F',
            woodMain: '#A6623E',
            woodDark: '#733F26',
            steel: '#C4B69C',
            iron: '#3E3936',
            brass: '#D98E45',
            signal: '#C93B4B',
            glow: '#FF8A2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_timber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        baseH: 0.14,
        ballastH: 0.12,
        ballastW: 2.34,
        sleeperW: 1.88,
        sleeperH: 0.11,
        sleeperD: 0.21,
        gauge: 1.10,
        halfGauge: 0.55,
        railWebH: 0.055,
        railHeadH: 0.050,
        railTopY: 0.14 + 0.10 + 0.09 + 0.055 + 0.050,
        archH: archHeight,
        postSize: 0.24,
        beamH: 0.26,
        bentZ: 2.12,
        bentX: 1.66,
        branchPostX: 2.22,
        branchPostZ: 1.46
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const weatherPreset = roleProfile.weatheringPreset || 'subtle';

    const matFloor = makeMat('mat_mine_floor', 'stone_mineral', {
        color: pal.floor, roughness: 0.90, metalness: 0.02, weathering: weatherPreset
    });
    const matBallast = makeMat('mat_rail_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.88, metalness: 0.03, weathering: weatherPreset
    });
    const matWood = makeMat('mat_timber_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.74, metalness: 0.03, weathering: weatherPreset
    });
    const matWoodDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: weatherPreset
    });
    const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_lantern_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSignal = makeMat('mat_switch_signal', 'primary_surface', {
        color: pal.signal, roughness: 0.46, metalness: 0.08
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_junction_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6A832';
        for (let sx = 18; sx < w - 24; sx += 38) {
            ctx.fillRect(sx, 14, 18, 10);
            ctx.fillRect(sx, h - 24, 18, 10);
        }
        ctx.fillStyle = '#FFF3D6';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAFT 04 · JUNCTION B', w * 0.5, h * 0.45, w - 48);
        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('MAIN LINE ↑    ORE SPUR →', w * 0.5, h * 0.74, w - 56);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_timber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mine_floor) matByName.mat_mine_floor.color.set(p.floor);
        if (matByName.mat_rail_ballast) matByName.mat_rail_ballast.color.set(p.ballast);
        if (matByName.mat_timber_main) matByName.mat_timber_main.color.set(p.woodMain);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.woodDark);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_switch_signal) matByName.mat_switch_signal.color.set(p.signal);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    // 1. Sub-Grade Mine Floor & Ballast Embankments (Exact 6.0m Grid Lock)
    const floorSlab = markNamedPart(makeMesh(
        'mine_floor_slab',
        makeRoundedBox(L.snap, L.baseH, L.snap, 0.015, { segments: 1, smoothness: smoothVal, flatAxes: ['x', 'z'] }),
        matFloor
    ));
    floorSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(floorSlab);

    const ballastTopY = L.baseH + L.ballastH - 0.02;
    const mainBallast = markNamedPart(makeMesh(
        'main_ballast_bed',
        makeRoundedBox(L.ballastW, L.ballastH, L.snap, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'], taper: 0.84, taperAnchor: 'bottom' }),
        matBallast
    ));
    mainBallast.position.set(0, L.baseH + L.ballastH * 0.5 - 0.02, 0);
    animGroup.add(mainBallast);

    const branchBallast = markNamedPart(makeMesh(
        'branch_ballast_bed',
        makeRoundedBox(L.halfSnap, L.ballastH - 0.008, L.ballastW - 0.06, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['x'], taper: 0.84, taperAnchor: 'bottom' }),
        matBallast
    ));
    branchBallast.position.set(L.halfSnap * 0.5, L.baseH + (L.ballastH - 0.008) * 0.5 - 0.02, 0);
    animGroup.add(branchBallast);

    // Curved ballast fillet bridging the -Z to +X turnout arc
    const ballastArcPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = (i / 8) * Math.PI * 0.5;
        ballastArcPts.push([L.halfSnap - L.halfSnap * Math.cos(ang), ballastTopY - 0.048, -L.halfSnap + L.halfSnap * Math.sin(ang)]);
    }
    const curveBallast = makeMesh(
        'turnout_ballast_fillet',
        makeTaperedTube(ballastArcPts, 0.96, 10, 6, { profile: 'rect', aspect: 0.09, normalHint: [0, 1, 0], capEnds: true }),
        matBallast
    );
    animGroup.add(curveBallast);

    // Recessed Mine Drainage Sumps along -X floor
    const drainGeo = makeRecessedPanel(0.46, 0.055, 0.62, 0.045, 0.038, 0.006, { upAxis: '+y' });
    const grateBarGeo = makeRoundedBox(0.36, 0.016, 0.028, 0.004, 1, 2.4);
    for (const [idx, dz] of [-1.52, 1.48].entries()) {
        const sump = markNamedPart(makeMesh(`mine_drain_sump_${idx + 1}`, drainGeo, matIron));
        sump.position.set(-2.12, L.baseH - 0.018, dz);
        animGroup.add(sump);
        for (let b = -2; b <= 2; b++) {
            const bar = makeMesh(`mine_drain_bar_${idx + 1}_${b + 3}`, grateBarGeo, matIron, false);
            bar.position.set(-2.12, L.baseH - 0.002, dz + b * 0.10);
            animGroup.add(bar);
        }
    }
    drainGeo.dispose();
    grateBarGeo.dispose();

    // 2. Timber Sleepers (Main Line + Curved Turnout Branch) & Iron Tie-Plates
    const sleeperCenterY = ballastTopY + L.sleeperH * 0.5 - 0.02;
    const sleeperTopY = sleeperCenterY + L.sleeperH * 0.5;
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014, 1, smoothVal));
    const tiePlateGeo = makeRoundedBox(0.15, 0.022, 0.19, 0.004, 1, 2.5);

    const zSpan = L.snap - 0.56;
    for (let i = 0; i < sleeperCount; i++) {
        const t = sleeperCount > 1 ? i / (sleeperCount - 1) : 0.5;
        const sz = -zSpan * 0.5 + t * zSpan;
        const isSwitchTie = sz > -1.35 && sz < -0.15;
        const tieW = isSwitchTie ? L.sleeperW + 0.56 : L.sleeperW;
        const tieGeo = isSwitchTie
            ? bakeConvexEdgeHighlight(makeRoundedBox(tieW, L.sleeperH, L.sleeperD, 0.014, 1, smoothVal))
            : sleeperGeo;
        const tie = makeMesh(`main_sleeper_${i + 1}`, tieGeo, i % 2 === 0 ? matWood : matWoodDark);
        tie.position.set(isSwitchTie ? -0.22 : 0, sleeperCenterY, sz);
        tie.rotation.y = (rand() - 0.5) * 0.035;
        tie.rotation.z = (rand() - 0.5) * 0.014;
        animGroup.add(tie);
        if (isSwitchTie) tieGeo.dispose();

        if (i % 2 === 0) {
            for (const sgn of [-1, 1]) {
                const plate = makeMesh(`main_tieplate_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, tiePlateGeo, matIron, false);
                plate.position.set(sgn * L.halfGauge, sleeperTopY + 0.006, sz);
                animGroup.add(plate);
            }
        }
    }
    sleeperGeo.dispose();

    // Branch line sleepers cleanly separated from main line (angles 36deg .. 86deg)
    const branchTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW - 0.06, L.sleeperH, L.sleeperD, 0.014, 1, smoothVal));
    const branchAngles = [0.68, 0.88, 1.08, 1.28, 1.48];
    for (const [idx, ang] of branchAngles.entries()) {
        const bx = L.halfSnap - L.halfSnap * Math.cos(ang);
        const bz = -L.halfSnap + L.halfSnap * Math.sin(ang);
        const bTie = makeMesh(`branch_sleeper_${idx + 1}`, branchTieGeo, idx % 2 === 0 ? matWoodDark : matWood);
        bTie.position.set(bx, sleeperCenterY - 0.005, bz);
        bTie.rotation.y = -ang + (rand() - 0.5) * 0.03;
        animGroup.add(bTie);

        if (idx % 2 === 1) {
            for (const rOff of [-L.halfGauge, L.halfGauge]) {
                const px = L.halfSnap - (L.halfSnap + rOff) * Math.cos(ang);
                const pz = -L.halfSnap + (L.halfSnap + rOff) * Math.sin(ang);
                const bPlate = makeMesh(`branch_tieplate_${idx + 1}_${rOff > 0 ? 'o' : 'i'}`, tiePlateGeo, matIron, false);
                bPlate.position.set(px, sleeperTopY + 0.001, pz);
                bPlate.rotation.y = -ang;
                animGroup.add(bPlate);
            }
        }
    }
    branchTieGeo.dispose();
    tiePlateGeo.dispose();

    // 3. Steel Minecart Rails (Main Straight + Quarter-Circle Turnout + Frog & Guard Rails)
    const webCenterY = sleeperTopY + L.railWebH * 0.5 - 0.004;
    const headCenterY = sleeperTopY + L.railWebH + L.railHeadH * 0.5 - 0.006;

    const mainWebGeo = makeRoundedBox(0.095, L.railWebH, L.snap, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const mainHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, L.railHeadH, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.halfGauge;
        const web = makeMesh(`main_rail_web_${tag}`, mainWebGeo, matIron);
        web.position.set(rx, webCenterY, 0);
        animGroup.add(web);

        const head = markNamedPart(makeMesh(`main_rail_head_${tag}`, mainHeadGeo, matSteel));
        head.position.set(rx, headCenterY, 0);
        animGroup.add(head);
    }
    mainWebGeo.dispose();
    mainHeadGeo.dispose();

    // Curved Turnout Rails centered at (3.0, -3.0): outer R = 3.55, inner R = 2.45
    const buildCurvedRail = (name, radius, yCenter, halfW, halfH, mat) => {
        const pts = [];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const ang = (i / steps) * Math.PI * 0.5;
            pts.push([L.halfSnap - radius * Math.cos(ang), yCenter, -L.halfSnap + radius * Math.sin(ang)]);
        }
        const aspect = halfH / Math.max(0.005, halfW);
        const geo = makeTaperedTube(pts, halfW, steps, 6, {
            profile: 'rect', aspect, normalHint: [0, 1, 0], capEnds: true
        });
        return markNamedPart(makeMesh(name, geo, mat));
    };

    animGroup.add(buildCurvedRail('branch_rail_web_outer', L.halfSnap + L.halfGauge, webCenterY - 0.004, 0.044, L.railWebH * 0.5, matIron));
    animGroup.add(buildCurvedRail('branch_rail_head_outer', L.halfSnap + L.halfGauge, headCenterY - 0.004, 0.032, L.railHeadH * 0.48, matSteel));
    animGroup.add(buildCurvedRail('branch_rail_web_inner', L.halfSnap - L.halfGauge, webCenterY - 0.004, 0.044, L.railWebH * 0.5, matIron));
    animGroup.add(buildCurvedRail('branch_rail_head_inner', L.halfSnap - L.halfGauge, headCenterY - 0.004, 0.032, L.railHeadH * 0.48, matSteel));

    // Cast-Iron Frog Crossing Plate at (x = +0.55, z = -0.43) + Guard Check Rail at (x = -0.41, z = -0.43)
    const frogPlate = markNamedPart(makeMesh(
        'rail_frog_casting',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.048, 0.58, 0.008, 1, 2.5)),
        matIron
    ));
    frogPlate.position.set(L.halfGauge, sleeperTopY + 0.022, -0.43);
    animGroup.add(frogPlate);

    const guardRail = makeMesh(
        'rail_guard_check',
        bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.075, 0.88, 0.008, 1, 2.5)),
        matSteel
    );
    guardRail.position.set(-L.halfGauge + 0.13, sleeperTopY + 0.042, -0.43);
    animGroup.add(guardRail);

    // 4. Manual Railway Switch Stand, Weighted Throw Lever & Trackside Signal
    const switchX = -1.48;
    const switchZ = -0.68;
    const standBase = markNamedPart(makeMesh(
        'switch_stand_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.10, 0.52, 0.012, 1, 2.5)),
        matIron
    ));
    standBase.position.set(switchX, sleeperTopY + 0.035, switchZ);
    animGroup.add(standBase);

    const standBody = makeMesh(
        'switch_stand_harp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.48, 0.34, 0.014, { segments: 1, smoothness: 2.5, taper: 0.68, taperAnchor: 'bottom' })),
        matIron
    );
    standBody.position.set(switchX, sleeperTopY + 0.30, switchZ);
    animGroup.add(standBody);

    // Connecting Throw Rod from switch stand to main rail blades
    const throwRod = makeStrutBetween(
        'switch_throw_rod',
        [switchX + 0.12, sleeperTopY + 0.055, switchZ],
        [-L.halfGauge + 0.02, sleeperTopY + 0.055, switchZ],
        0.024,
        matSteel,
        { embed: 0.03, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(throwRod);

    // Weighted Throw Lever Arm + Red Counterweight Sphere
    const leverArm = makeStrutBetween(
        'switch_lever_arm',
        [switchX, sleeperTopY + 0.44, switchZ],
        [switchX - 0.28, sleeperTopY + 0.96, switchZ + 0.20],
        [0.024, 0.018],
        matSteel,
        { embed: 0.03, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(leverArm);

    const counterweight = makeMesh('switch_counterweight', makeSmoothBlob(0.095, { wSeg: 10, hSeg: 8, amp: 0.002 }), matSignal);
    counterweight.position.set(switchX - 0.16, sleeperTopY + 0.74, switchZ + 0.11);
    animGroup.add(counterweight);

    // Switch Signal Mast + Painted Target Vane + Glowing Lamp Lens
    const mastPole = makeStrutBetween(
        'switch_signal_mast',
        [switchX, sleeperTopY + 0.48, switchZ],
        [switchX, sleeperTopY + 1.38, switchZ],
        0.028,
        matIron,
        { embed: 0.04, radialSeg: 6, parent: animGroup }
    );
    markNamedPart(mastPole);

    const targetVane = makeMesh(
        'switch_target_vane',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.035, 0.008, 1, 2.5)),
        matSignal
    );
    targetVane.position.set(switchX, sleeperTopY + 1.24, switchZ);
    targetVane.rotation.z = Math.PI * 0.25;
    animGroup.add(targetVane);

    const signalLampHousing = makeMesh(
        'switch_signal_lamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.16, 0.14, 0.014, 1, 2.5)),
        matBrass
    );
    signalLampHousing.position.set(switchX, sleeperTopY + 1.44, switchZ);
    animGroup.add(signalLampHousing);

    const signalLens = makeMesh(
        'switch_signal_lens',
        makeRoundedBox(0.10, 0.10, 0.155, 0.014, 1, 2.5),
        matGlow,
        false
    );
    signalLens.position.set(switchX, sleeperTopY + 1.44, switchZ);
    animGroup.add(signalLens);

    // 5. Heavy Timber Mine-Shaft Bracing Bents OR Open-Cut Surface Cribbing
    const timberColliders = [];
    if (hasTimberBracing) {
        const postH = L.archH - L.beamH;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, postH, L.postSize, 0.016, 1, smoothVal));
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.12, 0.18, L.postSize + 0.12, 0.016, 1, 2.4));
        const strapGeo = makeRoundedBox(L.postSize + 0.045, 0.14, L.postSize + 0.045, 0.008, 1, 2.5);
        const capMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bentX * 2 + 0.58, L.beamH, L.postSize + 0.04, 0.018, 1, smoothVal));

        // North (+Z) and South (-Z) Main Portal Bents
        let northCapBeam = null;
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'n' : 's';
            const bz = zSgn * L.bentZ;

            for (const xSgn of [-1, 1]) {
                const xTag = xSgn > 0 ? 'e' : 'w';
                const bx = xSgn * L.bentX;

                const plinth = makeMesh(`timber_plinth_${zTag}_${xTag}`, plinthGeo, matFloor);
                plinth.position.set(bx, L.baseH + 0.07, bz);
                animGroup.add(plinth);

                const post = markNamedPart(makeMesh(`timber_post_${zTag}_${xTag}`, postGeo, matWood));
                post.position.set(bx, L.baseH + postH * 0.5 + 0.04, bz);
                animGroup.add(post);
                timberColliders.push(post);

                const strap = makeMesh(`iron_strap_${zTag}_${xTag}`, strapGeo, matIron);
                strap.position.set(bx, L.baseH + postH - 0.08, bz);
                animGroup.add(strap);

                // Angled 45-deg Timber Knee Brace
                makeStrutBetween(
                    `timber_knee_${zTag}_${xTag}`,
                    [bx - xSgn * 0.06, L.baseH + postH - 0.62, bz],
                    [bx - xSgn * 0.68, L.baseH + postH + 0.04, bz],
                    0.095,
                    matWoodDark,
                    { embed: 0.08, radialSeg: 6, parent: animGroup }
                );
            }

            const cap = markNamedPart(makeMesh(`timber_cap_beam_${zTag}`, capMainGeo, matWoodDark));
            cap.position.set(0, L.baseH + postH + L.beamH * 0.5 - 0.02, bz);
            animGroup.add(cap);
            if (zSgn > 0) northCapBeam = cap;
        }
        capMainGeo.dispose();

        // Mount 512px Weathered Mine Sector Signboard on North Cap Beam (+Z face)
        if (northCapBeam) {
            const signBoard = markNamedPart(makeMesh(
                'junction_sign_board',
                bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.36, 0.048, 0.008, 1, 2.5)),
                matWood
            ));
            signBoard.position.set(0, L.baseH + postH + L.beamH * 0.5 - 0.02, L.bentZ + L.postSize * 0.5 + 0.042);
            animGroup.add(signBoard);
            mountSurfaceDecal('junction_sign_graphic', signBoard, signDecalMat, [1.46, 0.32], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        }

        // East (+X) Branch Portal Frame
        const branchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.04, L.beamH, L.branchPostZ * 2 + 0.52, 0.018, 1, smoothVal));
        for (const zSgn of [-1, 1]) {
            const bz = zSgn * L.branchPostZ;
            const zTag = zSgn > 0 ? 'n' : 's';

            const plinth = makeMesh(`branch_plinth_${zTag}`, plinthGeo, matFloor);
            plinth.position.set(L.branchPostX, L.baseH + 0.07, bz);
            animGroup.add(plinth);

            const post = markNamedPart(makeMesh(`branch_timber_post_${zTag}`, postGeo, matWood));
            post.position.set(L.branchPostX, L.baseH + postH * 0.5 + 0.04, bz);
            animGroup.add(post);

            const strap = makeMesh(`branch_iron_strap_${zTag}`, strapGeo, matIron);
            strap.position.set(L.branchPostX, L.baseH + postH - 0.08, bz);
            animGroup.add(strap);

            makeStrutBetween(
                `branch_knee_${zTag}`,
                [L.branchPostX, L.baseH + postH - 0.58, bz - zSgn * 0.06],
                [L.branchPostX, L.baseH + postH + 0.04, bz - zSgn * 0.62],
                0.09,
                matWoodDark,
                { embed: 0.08, radialSeg: 6, parent: animGroup }
            );
        }
        const branchCap = markNamedPart(makeMesh('branch_timber_cap', branchCapGeo, matWoodDark));
        branchCap.position.set(L.branchPostX, L.baseH + postH + L.beamH * 0.5 - 0.02, 0);
        animGroup.add(branchCap);

        // Overhead Longitudinal Timber Stringers & Roof Lagging Planks
        const stringerY = L.baseH + postH + L.beamH + 0.06;
        const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.16, L.bentZ * 2 + 0.42, 0.012, 1, smoothVal));
        for (const xPos of [-1.42, 0, 1.42]) {
            const str = makeMesh(`overhead_stringer_${xPos}`, stringerGeo, matWood);
            str.position.set(xPos, stringerY, 0);
            animGroup.add(str);
        }
        stringerGeo.dispose();

        const plankGeo = makeRoundedBox(3.46, 0.055, 0.34, 0.008, 1, 2.4);
        for (const [idx, pz] of [-1.35, -0.45, 0.45, 1.35].entries()) {
            const plank = makeMesh(`roof_lagging_plank_${idx + 1}`, plankGeo, idx % 2 === 0 ? matWoodDark : matWood);
            plank.position.set(0, stringerY + 0.10, pz);
            plank.rotation.y = (rand() - 0.5) * 0.03;
            animGroup.add(plank);
        }
        plankGeo.dispose();
        postGeo.dispose();
        plinthGeo.dispose();
        strapGeo.dispose();
        branchCapGeo.dispose();

        // Hanging Brass Mine Lantern on North-West Bent
        const lanX = -1.24;
        const lanZ = L.bentZ - 0.14;
        const lanTopY = L.baseH + postH - 0.04;
        makeStrutBetween(
            'lantern_hanger_arm',
            [-L.bentX + 0.06, lanTopY - 0.08, lanZ],
            [lanX, lanTopY - 0.08, lanZ],
            0.022,
            matIron,
            { embed: 0.04, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_chain_rod',
            [lanX, lanTopY - 0.08, lanZ],
            [lanX, lanTopY - 0.30, lanZ],
            0.014,
            matIron,
            { embed: 0.02, radialSeg: 6, parent: animGroup }
        );

        const lanternCap = markNamedPart(makeMesh(
            'mine_lantern_cap',
            makeLatheProfile([[0, 0.10], [0.05, 0.09], [0.14, 0.01], [0.15, -0.02], [0, -0.02]], 10),
            matBrass
        ));
        lanternCap.position.set(lanX, lanTopY - 0.36, lanZ);
        animGroup.add(lanternCap);

        const lanternGlass = makeMesh(
            'mine_lantern_glass',
            makeLatheProfile([[0, -0.14], [0.085, -0.13], [0.105, -0.04], [0.095, 0.05], [0, 0.06]], 10),
            matGlass,
            false
        );
        lanternGlass.position.set(lanX, lanTopY - 0.44, lanZ);
        animGroup.add(lanternGlass);

        const lanternCore = makeMesh(
            'mine_lantern_core',
            makeSmoothBlob(0.052, { wSeg: 10, hSeg: 8, scaleY: 1.35, amp: 0.002 }),
            matGlow,
            false
        );
        lanternCore.position.set(lanX, lanTopY - 0.45, lanZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'mine_lantern_base',
            makeLatheProfile([[0, -0.04], [0.105, -0.03], [0.115, 0.02], [0, 0.02]], 10),
            matBrass
        );
        lanternBase.position.set(lanX, lanTopY - 0.58, lanZ);
        animGroup.add(lanternBase);
    } else {
        // Open-Cut Surface Mode: Low Timber Retaining Cribbing + Trackside Warning Bollard
        const cribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 2.35, 0.016, 1, smoothVal));
        const cribW = markNamedPart(makeMesh('surface_crib_beam_w', cribGeo, matWoodDark));
        cribW.position.set(-2.55, L.baseH + 0.11, 0);
        animGroup.add(cribW);
        cribGeo.dispose();

        const bollard = markNamedPart(makeMesh(
            'surface_warning_bollard',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.88, 0.24, 0.022, 1, 2.5)),
            matWood
        ));
        bollard.position.set(2.28, L.baseH + 0.42, 2.12);
        animGroup.add(bollard);

        const bollardCap = makeMesh(
            'surface_bollard_lamp',
            makeRoundedBox(0.18, 0.12, 0.18, 0.018, 1, 2.5),
            matGlow,
            false
        );
        bollardCap.position.set(2.28, L.baseH + 0.90, 2.12);
        animGroup.add(bollardCap);
    }

    // 6. Tertiary Details: Faceted Mine Ore Rocks & Timber Bumper Stops in Outer Corners
    const rockSpecs = [
        { name: 'ore_boulder_ne', pos: [2.25, L.baseH + 0.14, 2.36], r: 0.28, sx: 1.3, sy: 0.78, sz: 1.1 },
        { name: 'ore_boulder_se', pos: [2.36, L.baseH + 0.11, -2.28], r: 0.24, sx: 1.2, sy: 0.72, sz: 1.0 },
        { name: 'ore_boulder_nw', pos: [-2.32, L.baseH + 0.12, 2.38], r: 0.25, sx: 1.15, sy: 0.75, sz: 1.2 },
        { name: 'ore_boulder_sw', pos: [-2.35, L.baseH + 0.10, -2.35], r: 0.22, sx: 1.25, sy: 0.70, sz: 1.05 }
    ];
    for (const [idx, rs] of rockSpecs.entries()) {
        if (!hasTimberBracing && idx === 0) continue;
        const rawRock = makeSmoothBlob(rs.r, { wSeg: 7, hSeg: 6, amp: 0.18, freq: 2.2, scaleX: rs.sx, scaleY: rs.sy, scaleZ: rs.sz, seed: 31 + idx * 17 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = makeMesh(rs.name, rockGeo, idx % 2 === 0 ? matBallast : matFloor);
        rock.position.set(rs.pos[0], rs.pos[1], rs.pos[2]);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('exit_port', animGroup, [0, L.railTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port', 'rail_port'] });
    addSocket('branch_exit_port', animGroup, [L.halfSnap, L.railTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port', 'rail_port'] });

    addCollider({
        name: 'col_track_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.railTopY * 0.5, 0],
        halfExtents: [L.halfSnap, L.railTopY * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    if (hasTimberBracing && timberColliders.length > 0) {
        addAutoCollider(timberColliders, { name: 'col_timber_bracing', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}