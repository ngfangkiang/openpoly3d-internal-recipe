// Asset: mine_tunnel_track_curve | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6m grid-locked 90-degree curved minecart tunnel track with ballast, steel I-rails, timber bents & lantern accents.
// Sockets: entry_port (-Z), exit_port (+X) | Rig: static_diorama | Alignment: locked

export const meta = {
    id: 'mine_tunnel_track_curve',
    name: 'Mine Tunnel Track Curve',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_road_6m', 'curved_track_90deg', 'tunnel_arch', 'tiling_surface'],
    sceneTags: ['mine', 'tunnel', 'track', 'curve', 'rail', 'mining', 'underground', 'modular', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'timber_iron',
            options: ['timber_iron', 'deep_slate', 'gold_vein']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 2.50, min: 2.20, max: 2.90, step: 0.10 },
        sleeperCount: { type: 'number', group: 'structure', default: 9, min: 7, max: 11, step: 2 },
        hasTimberArches: { type: 'boolean', group: 'structure', default: true },
        hasOreCartProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Timber Mine Curve',
            values: {
                colorway: 'timber_iron',
                accentColor: '',
                archHeight: 2.50,
                sleeperCount: 9,
                hasTimberArches: true,
                hasOreCartProps: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Open Cut Curve',
            values: {
                colorway: 'deep_slate',
                accentColor: '',
                archHeight: 2.20,
                sleeperCount: 7,
                hasTimberArches: false,
                hasOreCartProps: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Shaft Curve',
            values: {
                colorway: 'gold_vein',
                accentColor: '',
                archHeight: 2.90,
                sleeperCount: 11,
                hasTimberArches: true,
                hasOreCartProps: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lantern Lit Shaft',
            values: {
                colorway: 'deep_slate',
                accentColor: '#FF9E2C',
                archHeight: 2.60,
                sleeperCount: 9,
                hasTimberArches: true,
                hasOreCartProps: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Bare Timber Gallery',
            values: {
                colorway: 'timber_iron',
                accentColor: '#00E5FF',
                archHeight: 2.40,
                sleeperCount: 7,
                hasTimberArches: true,
                hasOreCartProps: false,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'mine_tunnel_track_straight',
        'mine_ore_cart',
        'mine_tunnel_portal_entrance',
        'mine_track_switch_junction'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['timber_iron', 'deep_slate', 'gold_vein'], 'timber_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.20, 2.90, 2.50);
    const sleeperCount = clampInt(options.sleeperCount, 7, 11, 9);
    const hasTimberArches = options.hasTimberArches !== undefined ? Boolean(options.hasTimberArches) : true;
    const hasOreCartProps = options.hasOreCartProps !== undefined ? Boolean(options.hasOreCartProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway,
        accentColor,
        archHeight,
        sleeperCount,
        hasTimberArches,
        hasOreCartProps,
        nightMode
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        timber_iron: {
            bedrock: '#57524C',
            ballast: '#716A61',
            rock: '#6A655F',
            timber: '#8C5B32',
            sleeper: '#674122',
            rail: '#BAC5D0',
            iron: '#3E444D',
            glow: '#FF9E2C',
            ore: '#E8A838'
        },
        deep_slate: {
            bedrock: '#3F4650',
            ballast: '#565F6B',
            rock: '#4D5663',
            timber: '#6F4C33',
            sleeper: '#523826',
            rail: '#C2CDD8',
            iron: '#353C45',
            glow: '#FF9E2C',
            ore: '#00E5FF'
        },
        gold_vein: {
            bedrock: '#5B4D42',
            ballast: '#7A6857',
            rock: '#6C5A4C',
            timber: '#9A6638',
            sleeper: '#704724',
            rail: '#C4CCD4',
            iron: '#453F3A',
            glow: '#FFB340',
            ore: '#F2C94C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.timber_iron;
    const glowHex = resolveHex(accentColor, pal.glow);
    const oreHex = resolveHex(accentColor, pal.ore);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        rCurve: 3.0,
        arcCx: 3.0,
        arcCz: -3.0,
        floorH: 0.16,
        ballastH: 0.12,
        ballastHalfW: 1.08,
        sleeperH: 0.085,
        sleeperW: 1.76,
        sleeperD: 0.22,
        gauge: 1.12,
        railH: 0.11,
        railTopY: 0.16 + 0.10 + 0.085 + 0.11,
        archH: archHeight,
        tunnelHalfW: 1.48,
        postW: 0.24,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45),
        hasTimberArches,
        hasOreCartProps,
        sleeperCount
    });

    const evalArcPt = (theta, rOffset, y) => {
        const r = L.rCurve + rOffset;
        return [
            L.arcCx - r * Math.cos(theta),
            y,
            L.arcCz + r * Math.sin(theta)
        ];
    };

    const matBedrock = makeMat('mat_tunnel_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBallast = makeMat('mat_track_ballast', 'stone_mineral', {
        color: pal.ballast, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRock = makeMat('mat_tunnel_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_tunnel_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matSleeper = makeMat('mat_sleeper_wood', 'wood_natural', {
        color: pal.sleeper, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matRail = makeMat('mat_rail_steel', 'metal_hardware', {
        color: pal.rail, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLantern = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matOre = makeMat('mat_ore_crystal', 'emissive_core', {
        color: oreHex,
        roughness: 0.18,
        metalness: 0.22,
        emissive: oreHex,
        emissiveIntensity: nightMode ? 1.05 : 0.16,
        dayEmissive: oreHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: oreHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    const matWarningDecal = makeCanvasDecal('mat_curve_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E8B838';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B2520';
        ctx.lineWidth = Math.round(w * 0.06);
        ctx.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
        ctx.fillStyle = '#2B2520';
        ctx.beginPath();
        ctx.moveTo(w * 0.34, h * 0.72);
        ctx.lineTo(w * 0.34, h * 0.44);
        ctx.quadraticCurveTo(w * 0.34, h * 0.28, w * 0.52, h * 0.28);
        ctx.lineTo(w * 0.58, h * 0.28);
        ctx.lineTo(w * 0.58, h * 0.18);
        ctx.lineTo(w * 0.78, h * 0.35);
        ctx.lineTo(w * 0.58, h * 0.52);
        ctx.lineTo(w * 0.58, h * 0.42);
        ctx.lineTo(w * 0.52, h * 0.42);
        ctx.quadraticCurveTo(w * 0.46, h * 0.42, w * 0.46, h * 0.48);
        ctx.lineTo(w * 0.46, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CURVE', w * 0.5, h * 0.84, w * 0.78);
    }, {
        width: 256,
        height: 256,
        roughness: 0.62,
        metalness: 0.04,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.timber_iron;
        const gHex = rHex(applied.accentColor, p.glow);
        const oHex = rHex(applied.accentColor, p.ore);
        if (matByName.mat_tunnel_bedrock) matByName.mat_tunnel_bedrock.color.set(p.bedrock);
        if (matByName.mat_track_ballast) matByName.mat_track_ballast.color.set(p.ballast);
        if (matByName.mat_tunnel_rock) matByName.mat_tunnel_rock.color.set(p.rock);
        if (matByName.mat_tunnel_timber) matByName.mat_tunnel_timber.color.set(p.timber);
        if (matByName.mat_sleeper_wood) matByName.mat_sleeper_wood.color.set(p.sleeper);
        if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.rail);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_glow, gHex, 0.28);
            setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
        }
        if (matByName.mat_ore_crystal) {
            matByName.mat_ore_crystal.color.set(oHex);
            setDayEmissive(matByName.mat_ore_crystal, oHex, 0.16);
            setNightEmissive(matByName.mat_ore_crystal, oHex, 1.05);
        }
    });

    // 1. Grid-Locked 6m x 6m Mine Bedrock Floor Slab (Flush X/Z Seams)
    const floorSlab = markNamedPart(makeMesh(
        'tunnel_floor_slab',
        makeRoundedBox(L.snap, L.floorH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] }),
        matBedrock
    ));
    floorSlab.position.set(0, L.floorH * 0.5, 0);
    animGroup.add(floorSlab);

    // Recessed floor drainage sump in inner curve quadrant
    const sumpMesh = markNamedPart(makeMesh(
        'tunnel_drain_sump',
        makeRecessedPanel(0.58, 0.06, 0.58, 0.055, 0.042, 0.008, { upAxis: '+y' }),
        matIron
    ));
    sumpMesh.position.set(1.38, L.floorH - 0.022, -1.38);
    animGroup.add(sumpMesh);

    const grateBarGeo = makeRoundedBox(0.46, 0.016, 0.032, 0.004, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const bar = makeMesh(`sump_grate_bar_${i + 3}`, grateBarGeo, matIron);
        bar.position.set(1.38, L.floorH + 0.004, -1.38 + i * 0.092);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    // 2. Curved Gravel Ballast Bed & Twin Steel I-Rails
    const sampleCount = 15;
    const ballastPts = [];
    const railInnerPts = [];
    const railOuterPts = [];
    const flangeInnerPts = [];
    const flangeOuterPts = [];

    const sleeperY = L.floorH + L.ballastH * 0.84;
    const sleeperTopY = sleeperY + L.sleeperH * 0.5;
    const flangeY = sleeperTopY + 0.022;
    const railCenterY = sleeperTopY + L.railH * 0.56;

    for (let i = 0; i <= sampleCount; i++) {
        const theta = (i / sampleCount) * (Math.PI * 0.5);
        ballastPts.push(evalArcPt(theta, 0, L.floorH + L.ballastH * 0.42));
        railInnerPts.push(evalArcPt(theta, -L.gauge * 0.5, railCenterY));
        railOuterPts.push(evalArcPt(theta, L.gauge * 0.5, railCenterY));
        flangeInnerPts.push(evalArcPt(theta, -L.gauge * 0.5, flangeY));
        flangeOuterPts.push(evalArcPt(theta, L.gauge * 0.5, flangeY));
    }

    const ballastBed = markNamedPart(makeMesh(
        'track_ballast_curve',
        makeTaperedTube(ballastPts, L.ballastHalfW, 18, 8, {
            profile: 'd_trim',
            dFlat: 0.35,
            aspect: 0.14,
            normalHint: [0, 1, 0],
            capEnds: true
        }),
        matBallast
    ));
    animGroup.add(ballastBed);

    const railInner = markNamedPart(makeMesh(
        'track_rail_inner',
        bakeConvexEdgeHighlight(makeTaperedTube(railInnerPts, 0.036, 20, 6, {
            profile: 'rect',
            aspect: 1.55,
            squareness: 0.72,
            normalHint: [0, 1, 0],
            capEnds: true
        })),
        matRail
    ));
    animGroup.add(railInner);

    const railOuter = markNamedPart(makeMesh(
        'track_rail_outer',
        bakeConvexEdgeHighlight(makeTaperedTube(railOuterPts, 0.036, 20, 6, {
            profile: 'rect',
            aspect: 1.55,
            squareness: 0.72,
            normalHint: [0, 1, 0],
            capEnds: true
        })),
        matRail
    ));
    animGroup.add(railOuter);

    const flangeInner = makeMesh(
        'track_flange_inner',
        makeTaperedTube(flangeInnerPts, 0.062, 18, 6, {
            profile: 'rect',
            aspect: 0.34,
            squareness: 0.80,
            normalHint: [0, 1, 0],
            capEnds: true
        }),
        matIron
    );
    animGroup.add(flangeInner);

    const flangeOuter = makeMesh(
        'track_flange_outer',
        makeTaperedTube(flangeOuterPts, 0.062, 18, 6, {
            profile: 'rect',
            aspect: 0.34,
            squareness: 0.80,
            normalHint: [0, 1, 0],
            capEnds: true
        }),
        matIron
    );
    animGroup.add(flangeOuter);

    // 3. Radial Timber Sleepers, Iron Tie-Plates & Spikes
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.016, 1, L.smooth));
    const tiePlateGeo = makeRoundedBox(0.19, 0.024, 0.21, 0.005, 1, 2.5);
    const spikeGeo = makeRoundedBox(0.036, 0.034, 0.036, 0.006, 1, 2.4);

    for (let i = 0; i < L.sleeperCount; i++) {
        const theta = ((i + 0.5) / L.sleeperCount) * (Math.PI * 0.5);
        const pt = evalArcPt(theta, 0, sleeperY);
        const yawJitter = (rand() - 0.5) * 0.045;
        const sleeper = makeMesh(`track_sleeper_${i + 1}`, sleeperGeo, matSleeper);
        sleeper.position.set(pt[0], pt[1], pt[2]);
        sleeper.rotation.y = theta + yawJitter;
        animGroup.add(sleeper);

        for (const sgn of [-1, 1]) {
            const pPos = evalArcPt(theta, sgn * L.gauge * 0.5, sleeperTopY + 0.01);
            const plate = makeMesh(`track_tieplate_${i + 1}_${sgn > 0 ? 'o' : 'i'}`, tiePlateGeo, matIron);
            plate.position.set(pPos[0], pPos[1], pPos[2]);
            plate.rotation.y = theta;
            animGroup.add(plate);

            const spkPos = evalArcPt(theta, sgn * (L.gauge * 0.5 + 0.068), sleeperTopY + 0.024);
            const spike = makeMesh(`track_spike_${i + 1}_${sgn > 0 ? 'o' : 'i'}`, spikeGeo, matIron);
            spike.position.set(spkPos[0], spkPos[1], spkPos[2]);
            spike.rotation.y = theta;
            animGroup.add(spike);
        }
    }
    sleeperGeo.dispose();
    tiePlateGeo.dispose();
    spikeGeo.dispose();

    // 4. Sculpted Mine Cave Rock Walls & Corner Buttresses (Clamped strictly inside 6.0m grid)
    const rockSpecs = [
        { pos: [-2.18, L.floorH + 0.62, -1.92], r: 0.72, sx: 0.95, sy: 1.25, sz: 1.15, ry: 0.25 },
        { pos: [-2.22, L.floorH + 0.85, -0.58], r: 0.78, sx: 0.92, sy: 1.48, sz: 1.22, ry: 0.42 },
        { pos: [-2.05, L.floorH + 1.05, 0.86], r: 0.86, sx: 1.02, sy: 1.56, sz: 1.18, ry: 0.68 },
        { pos: [-1.52, L.floorH + 1.18, 1.88], r: 0.88, sx: 1.15, sy: 1.62, sz: 1.05, ry: 0.92 },
        { pos: [-0.36, L.floorH + 0.96, 2.22], r: 0.82, sx: 1.24, sy: 1.45, sz: 0.88, ry: 1.18 },
        { pos: [0.98, L.floorH + 0.76, 2.26], r: 0.74, sx: 1.18, sy: 1.28, sz: 0.86, ry: 1.40 },
        { pos: [2.16, L.floorH + 0.60, 2.24], r: 0.68, sx: 1.05, sy: 1.12, sz: 0.88, ry: 1.55 },
        { pos: [2.26, L.floorH + 0.56, -2.26], r: 0.74, sx: 0.96, sy: 1.10, sz: 0.96, ry: 0.78 },
        { pos: [2.36, L.floorH + 0.34, -1.52], r: 0.52, sx: 0.92, sy: 0.84, sz: 0.88, ry: 0.35 },
        { pos: [1.54, L.floorH + 0.32, -2.36], r: 0.50, sx: 0.88, sy: 0.82, sz: 0.92, ry: 1.12 }
    ];

    for (const [idx, rk] of rockSpecs.entries()) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
            wSeg: 8,
            hSeg: 6,
            amp: 0.16,
            freq: 2.3,
            scaleX: rk.sx,
            scaleY: rk.sy * (L.archH / 2.50),
            scaleZ: rk.sz,
            seed: 41 + idx * 17
        })));
        const rockMesh = makeMesh(`tunnel_rock_wall_${idx + 1}`, rockGeo, matRock);
        rockMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rockMesh.rotation.y = rk.ry;
        if (idx === 2 || idx === 7) markNamedPart(rockMesh);
        animGroup.add(rockMesh);
    }

    // 5. Heavy Timber Tunnel Arches, Knee Braces, Iron Gussets & Curved Roof Stringers
    if (L.hasTimberArches) {
        const archThetas = [0.09, 0.55, 1.02, 1.48];
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.archH, L.postW, 0.022, 1, L.smooth));
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.14, 0.20, L.postW + 0.14, 0.02, 1, 2.4));
        const capLen = L.tunnelHalfW * 2 + L.postW * 1.45;
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capLen, 0.26, 0.26, 0.024, 1, L.smooth));
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.30, 0.29, 0.014, 1, 2.4));
        const boltGeo = makeRoundedBox(0.055, 0.055, 0.32, 0.01, 1, 2.4);

        const eaveInnerPts = [];
        const eaveOuterPts = [];
        const ridgePts = [];

        for (const [bIdx, theta] of archThetas.entries()) {
            const capY = L.floorH + L.archH;
            const centerPt = evalArcPt(theta, 0, capY);
            const bentGroup = K.makeGroup(`timber_bent_${bIdx + 1}`);
            bentGroup.position.set(centerPt[0], L.floorH, centerPt[2]);
            bentGroup.rotation.y = theta;
            animGroup.add(bentGroup);

            const capBeam = makeMesh(`timber_cap_${bIdx + 1}`, capGeo, matTimber);
            capBeam.position.set(0, L.archH, 0);
            if (bIdx === 0 || bIdx === 3) markNamedPart(capBeam);
            bentGroup.add(capBeam);

            for (const sgn of [-1, 1]) {
                const sideTag = sgn > 0 ? 'o' : 'i';
                const baseOffX = sgn * L.tunnelHalfW;
                const topOffX = sgn * (L.tunnelHalfW - 0.14);

                const plinth = makeMesh(`timber_plinth_${bIdx + 1}_${sideTag}`, plinthGeo, matRock);
                plinth.position.set(baseOffX, 0.08, 0);
                bentGroup.add(plinth);

                const post = makeMesh(`timber_post_${bIdx + 1}_${sideTag}`, postGeo, matTimber);
                post.position.set((baseOffX + topOffX) * 0.5, L.archH * 0.5, 0);
                post.rotation.z = sgn * 0.055;
                if (bIdx === 0) markNamedPart(post);
                bentGroup.add(post);

                const gusset = makeMesh(`timber_gusset_${bIdx + 1}_${sideTag}`, gussetGeo, matIron);
                gusset.position.set(topOffX, L.archH - 0.04, 0);
                bentGroup.add(gusset);

                const bolt = makeMesh(`timber_bolt_${bIdx + 1}_${sideTag}`, boltGeo, matRail);
                bolt.position.set(topOffX, L.archH - 0.04, 0);
                bentGroup.add(bolt);

                makeStrutBetween(
                    `timber_brace_${bIdx + 1}_${sideTag}`,
                    [topOffX - sgn * 0.06, L.archH - 0.62, 0],
                    [topOffX - sgn * 0.60, L.archH - 0.06, 0],
                    0.072,
                    matTimber,
                    { embed: 0.04, radialSeg: 6, parent: bentGroup }
                );
            }

            eaveInnerPts.push(evalArcPt(theta, -(L.tunnelHalfW - 0.22), capY + 0.16));
            eaveOuterPts.push(evalArcPt(theta, L.tunnelHalfW - 0.22, capY + 0.16));
            ridgePts.push(evalArcPt(theta, 0, capY + 0.18));
        }

        postGeo.dispose();
        plinthGeo.dispose();
        capGeo.dispose();
        gussetGeo.dispose();
        boltGeo.dispose();

        const stringerInner = markNamedPart(makeMesh(
            'timber_stringer_inner',
            makeTaperedTube(eaveInnerPts, 0.085, 14, 6, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true }),
            matTimber
        ));
        animGroup.add(stringerInner);

        const stringerOuter = markNamedPart(makeMesh(
            'timber_stringer_outer',
            makeTaperedTube(eaveOuterPts, 0.085, 14, 6, { profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true }),
            matTimber
        ));
        animGroup.add(stringerOuter);

        const stringerRidge = makeMesh(
            'timber_stringer_ridge',
            makeTaperedTube(ridgePts, 0.105, 14, 6, { profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true }),
            matSleeper
        );
        animGroup.add(stringerRidge);
    }

    // 6. Trackside Lanterns, Glowing Ore Veins, Warning Sign & Spare Sleepers
    if (L.hasOreCartProps) {
        const lanternPostThetas = [0.34, 1.24];
        const lPostGeo = makeRoundedBox(0.11, 1.42, 0.11, 0.014, 1, 2.5);
        const lArmGeo = makeRoundedBox(0.42, 0.07, 0.07, 0.01, 1, 2.5);
        const lCapGeo = makeRoundedBox(0.22, 0.06, 0.22, 0.012, 1, 2.5);
        const lCoreGeo = makeRoundedBox(0.15, 0.22, 0.15, 0.025, 1, 2.4);

        for (const [idx, theta] of lanternPostThetas.entries()) {
            const sideSgn = idx === 0 ? -1 : 1;
            const pPt = evalArcPt(theta, sideSgn * (L.ballastHalfW + 0.28), L.floorH);
            const lGroup = K.makeGroup(`mine_lantern_post_${idx + 1}`);
            lGroup.position.set(pPt[0], pPt[1], pPt[2]);
            lGroup.rotation.y = theta;
            animGroup.add(lGroup);

            const lp = makeMesh(`lantern_stanchion_${idx + 1}`, lPostGeo, matIron);
            lp.position.set(0, 0.68, 0);
            lGroup.add(lp);

            const arm = makeMesh(`lantern_arm_${idx + 1}`, lArmGeo, matIron);
            arm.position.set(-sideSgn * 0.18, 1.34, 0);
            lGroup.add(arm);

            const topCap = makeMesh(`lantern_cap_top_${idx + 1}`, lCapGeo, matIron);
            topCap.position.set(-sideSgn * 0.34, 1.27, 0);
            lGroup.add(topCap);

            const botCap = makeMesh(`lantern_cap_bot_${idx + 1}`, lCapGeo, matIron);
            botCap.position.set(-sideSgn * 0.34, 0.99, 0);
            lGroup.add(botCap);

            const core = markNamedPart(makeMesh(`lantern_globe_${idx + 1}`, lCoreGeo, matLantern, false));
            core.position.set(-sideSgn * 0.34, 1.13, 0);
            lGroup.add(core);
        }
        lPostGeo.dispose();
        lArmGeo.dispose();
        lCapGeo.dispose();
        lCoreGeo.dispose();

        // Glowing ore crystal clusters embedded into outer cave wall
        const oreClusters = [
            { pos: [-1.72, L.floorH + 0.82, 0.62], ry: 0.72, scale: 1.0 },
            { pos: [-0.88, L.floorH + 0.96, 1.66], ry: 1.15, scale: 0.88 }
        ];
        for (const [cIdx, cl] of oreClusters.entries()) {
            const cGroup = K.makeGroup(`ore_vein_cluster_${cIdx + 1}`);
            cGroup.position.set(cl.pos[0], cl.pos[1], cl.pos[2]);
            cGroup.rotation.y = cl.ry;
            animGroup.add(cGroup);

            for (let s = 0; s < 3; s++) {
                const shardH = (0.28 + s * 0.08) * cl.scale;
                const shardGeo = makeFaceted(makeRoundedBox(0.11 * cl.scale, shardH, 0.10 * cl.scale, 0.025, 1, 2.2, 0.55));
                const shard = makeMesh(`ore_crystal_${cIdx + 1}_${s + 1}`, shardGeo, matOre, false);
                shard.position.set((s - 1) * 0.11, shardH * 0.32, (s % 2) * 0.06);
                shard.rotation.set(0.18 * (s - 1), s * 0.65, -0.26 * (s - 1));
                cGroup.add(shard);
            }
        }

        // Trackside Curve Warning Signboard with 256px Canvas Decal
        const signPt = evalArcPt(0.14, -(L.ballastHalfW + 0.30), L.floorH);
        const signGroup = K.makeGroup('track_warning_sign');
        signGroup.position.set(signPt[0], signPt[1], signPt[2]);
        signGroup.rotation.y = Math.PI + 0.14;
        animGroup.add(signGroup);

        const signPost = makeMesh('sign_post', makeRoundedBox(0.08, 1.16, 0.08, 0.012, 1, 2.5), matTimber);
        signPost.position.set(0, 0.56, 0);
        signGroup.add(signPost);

        const signBoard = markNamedPart(makeMesh('sign_board', makeRoundedBox(0.46, 0.46, 0.055, 0.012, 1, 2.5), matIron));
        signBoard.position.set(0, 1.12, 0.02);
        signGroup.add(signBoard);

        mountSurfaceDecal('sign_board_decal', signBoard, matWarningDecal, [0.40, 0.40], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: signGroup
        });

        // Stacked spare timber ties in the outer corner alcove (asymmetric storytelling accent)
        const spareGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.10, 0.16, 0.014, 1, 2.4));
        const sparePos = [
            [-1.56, L.floorH + 0.05, -2.26, 0.24],
            [-1.52, L.floorH + 0.05, -2.06, 0.28],
            [-1.54, L.floorH + 0.15, -2.16, 0.21]
        ];
        for (const [idx, sp] of sparePos.entries()) {
            const tie = makeMesh(`spare_sleeper_${idx + 1}`, spareGeo, matSleeper);
            tie.position.set(sp[0], sp[1], sp[2]);
            tie.rotation.y = sp[3];
            animGroup.add(tie);
        }
        spareGeo.dispose();
    }

    // 7. Curve-Tangent Entry/Exit Port Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.railTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [L.halfSnap, L.railTopY, 0], [0, Math.PI * 0.5, 0], { accepts: ['road_port'] });

    addAutoCollider(floorSlab, {
        name: 'col_tunnel_floor',
        type: 'box',
        parentNode: animGroup,
        layer: 'terrain'
    });
    addCollider({
        name: 'col_outer_rock_wall',
        type: 'box',
        parentNode: animGroup,
        center: [-1.85, L.floorH + L.archH * 0.42, 1.85],
        rot: [0, Math.PI * 0.25, 0],
        halfExtents: [2.15, L.archH * 0.42, 0.68],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_inner_buttress',
        type: 'box',
        parentNode: animGroup,
        center: [2.25, L.floorH + 0.48, -2.25],
        rot: [0, Math.PI * 0.25, 0],
        halfExtents: [0.76, 0.48, 0.62],
        layer: 'architecture'
    });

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