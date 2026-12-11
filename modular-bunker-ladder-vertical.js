// Asset: modular_bunker_ladder_vertical | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Reinforced Concrete Bunker Wall with Vertical Steel Ladder, Safety Cage & Hinged Lockout Gate

export const meta = {
    id: 'modular_bunker_ladder_vertical',
    name: 'Modular Bunker Ladder Vertical',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'climbable_ladder', 'openable_gate', 'tiling_wall'],
    sceneTags: ['bunker', 'ladder', 'vertical', 'modular', 'industrial', 'concrete', 'military', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bunker_concrete', options: ['bunker_concrete', 'olive_fortress', 'hazard_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        rungCount: { type: 'integer', group: 'structure', default: 9, min: 7, max: 11, step: 1 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Concrete Bunker Ladder',
            values: { colorway: 'bunker_concrete', accentColor: '', wallHeight: 3.0, rungCount: 9, hasSafetyCage: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Shaft',
            values: { colorway: 'bunker_concrete', accentColor: '', wallHeight: 2.6, rungCount: 7, hasSafetyCage: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Olive Open Gate',
            values: { colorway: 'olive_fortress', accentColor: '', wallHeight: 3.6, rungCount: 11, hasSafetyCage: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Emergency Shift',
            values: { colorway: 'bunker_concrete', accentColor: '#FF9E2C', wallHeight: 3.2, rungCount: 10, hasSafetyCage: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Rust Industrial Uncaged',
            values: { colorway: 'hazard_rust', accentColor: '#FF5252', wallHeight: 3.4, rungCount: 10, hasSafetyCage: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_bunker_blast_door',
        'modular_bunker_vent_wall',
        'modular_bunker_catwalk_platform',
        'modular_bunker_corner_pillar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bunker_concrete', 'olive_fortress', 'hazard_rust'], 'bunker_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const rungCount = clampInt(options.rungCount, 7, 11, 9);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, rungCount, hasSafetyCage, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bunker_concrete: {
            concrete: '#767E86',
            trim: '#525A63',
            steel: '#3C444D',
            steelBright: '#9AA5B1',
            hazard: '#E0A434',
            lamp: '#FF9E2C',
            signBg: '#2C333B'
        },
        olive_fortress: {
            concrete: '#697263',
            trim: '#4A5246',
            steel: '#363D38',
            steelBright: '#8B968A',
            hazard: '#D4A24C',
            lamp: '#FF9E2C',
            signBg: '#272E28'
        },
        hazard_rust: {
            concrete: '#706863',
            trim: '#4F4743',
            steel: '#4A3A35',
            steelBright: '#9C8B82',
            hazard: '#D96B2B',
            lamp: '#FF5252',
            signBg: '#302623'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bunker_concrete;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        bayW: 0.88,
        pierW: 0.56,
        backWallD: 0.16,
        ladderW: 0.48,
        railZ: 0.20,
        railW: 0.044,
        railD: 0.068,
        gateBotY: 0.36,
        gateH: 0.74,
        cageStartY: 1.24,
        cageDepth: 0.42,
        rungCount,
        hasSafetyCage
    });

    const matConcrete = makeMat('mat_bunker_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_bunker_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.85,
        metalness: 0.04,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matSteelDark = makeMat('mat_ladder_steel_dark', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matSteelBright = makeMat('mat_ladder_steel_bright', 'metal_hardware', {
        color: pal.steelBright,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microKind: 'knurled_grip'
    });
    const matHazard = makeMat('mat_bunker_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.48,
        metalness: 0.12,
        microKind: 'panel_lines'
    });
    const matLampCore = makeMat('mat_bunker_lamp_core', 'emissive_core', {
        color: lampHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lampHex,
        emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: lampHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: lampHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_bunker_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(10, 10, w - 20, 46);
        ctx.fillStyle = '#1E2328';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR B-04', w * 0.5, 34, w - 32);
        ctx.fillStyle = '#E6EDF3';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('SHAFT 02', w * 0.5, h * 0.56, w - 36);
        ctx.fillStyle = '#9AA5B1';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('VERTICAL ACCESS', w * 0.5, h * 0.80, w - 36);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.08, transparent: false });

    const matGateDecal = makeCanvasDecal('mat_gate_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#24292F';
        for (let sx = -h; sx < w + h; sx += 38) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 18, 0);
            ctx.lineTo(sx - 28, h);
            ctx.lineTo(sx - 46, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1E2328';
        ctx.fillRect(16, h * 0.28, w - 32, h * 0.44);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(16, h * 0.28, w - 32, h * 0.44);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AUTHORIZED', w * 0.5, h * 0.50, w - 44);
    }, { width: 256, height: 128, roughness: 0.50, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bunker_concrete;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_bunker_concrete) matByName.mat_bunker_concrete.color.set(p.concrete);
        if (matByName.mat_bunker_trim) matByName.mat_bunker_trim.color.set(p.trim);
        if (matByName.mat_ladder_steel_dark) matByName.mat_ladder_steel_dark.color.set(p.steel);
        if (matByName.mat_ladder_steel_bright) matByName.mat_ladder_steel_bright.color.set(p.steelBright);
        if (matByName.mat_bunker_hazard) matByName.mat_bunker_hazard.color.set(p.hazard);
        if (matByName.mat_bunker_lamp_core) {
            matByName.mat_bunker_lamp_core.color.set(lHex);
            setDayEmissive(matByName.mat_bunker_lamp_core, lHex, 0.25);
            setNightEmissive(matByName.mat_bunker_lamp_core, lHex, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Concrete Bunker Wall (Flush X=±1.000 mating faces)
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.pierW - 0.012, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5);
    const pilasterH = pierH - L.dadoH - 0.008;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, pilasterH, L.wallD + 0.056, 0.012, 1, 2.6));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`bunker_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`bunker_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`bunker_bay_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.bayW * 0.5 + 0.055), L.dadoH + pilasterH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();

    const cornice = markNamedPart(makeMesh(
        'bunker_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const threshold = markNamedPart(makeMesh(
        'bunker_bay_threshold',
        makeRoundedBox(L.bayW, 0.08, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    threshold.position.set(0, 0.04, 0);
    animGroup.add(threshold);

    const bayBackH = pierH - 0.08;
    const bayBack = markNamedPart(makeMesh(
        'bunker_bay_backwall',
        makeRoundedBox(L.bayW, bayBackH, L.backWallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    bayBack.position.set(0, 0.08 + bayBackH * 0.5, -L.wallD * 0.5 + L.backWallD * 0.5);
    animGroup.add(bayBack);

    const bayPanel = markNamedPart(makeMesh(
        'bunker_bay_recess_plate',
        makeRecessedPanel(L.bayW - 0.06, bayBackH - 0.14, 0.054, 0.045, 0.032, 0.008),
        matSteelDark
    ));
    bayPanel.position.set(0, 0.08 + bayBackH * 0.5, -0.002);
    bayPanel.userData.aoOccluder = false;
    animGroup.add(bayPanel);

    // Concrete form-tie bolsters on front piers + top lifting lugs + rear industrial detail
    const bolsterGeo = makeRoundedBox(0.18, 0.10, 0.024, 0.006, 1, 2.4);
    const bolsterCoords = [[-0.74, 0.92], [0.74, 1.38], [-0.74, 2.18], [0.74, 0.84]];
    for (let i = 0; i < bolsterCoords.length; i++) {
        const b = makeMesh(`bunker_bolster_${i + 1}`, bolsterGeo, matTrim);
        b.position.set(bolsterCoords[i][0], bolsterCoords[i][1], L.wallD * 0.5 + 0.008);
        animGroup.add(b);
    }
    bolsterGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.045, 0.16, 0.008, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const lug = makeMesh(`bunker_top_lug_${tag}`, lugGeo, matSteelDark);
        lug.position.set(sgn * 0.72, L.wallH + 0.012, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const rearLouver = markNamedPart(makeMesh(
        'bunker_rear_vent_panel',
        makeRecessedPanel(0.76, 0.92, 0.06, 0.05, 0.036, 0.008, { upAxis: '-z' }),
        matSteelDark
    ));
    rearLouver.position.set(0, 1.32, -L.wallD * 0.5 - 0.022);
    animGroup.add(rearLouver);

    const rearPipe = makeStrutBetween(
        'bunker_rear_conduit',
        [-0.94, L.wallH - 0.58, -L.wallD * 0.5 - 0.042],
        [0.94, L.wallH - 0.58, -L.wallD * 0.5 - 0.042],
        0.024,
        matSteelBright,
        { radialSeg: 8, parent: animGroup }
    );
    rearPipe.castShadow = true;

    const clampGeo = makeRoundedBox(0.05, 0.075, 0.068, 0.008, 1, 2.4);
    for (const cx of [-0.72, 0.0, 0.72]) {
        const cl = makeMesh(`rear_conduit_clamp_${cx < 0 ? 'l' : cx > 0 ? 'r' : 'c'}`, clampGeo, matSteelDark);
        cl.position.set(cx, L.wallH - 0.58, -L.wallD * 0.5 - 0.030);
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // 2. Heavy-Duty Vertical Steel Bunker Ladder
    const railH = L.wallH - 0.04;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, railH, L.railD, 0.010, 2, 2.4));
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.036, 0.14, 0.008, 1, 2.4));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.072, 0.24, 0.008, 1, 2.4));
    const bracketYs = [0.32, L.wallH * 0.52, L.wallH - 0.34];

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const rx = sgn * L.ladderW * 0.5;
        const rail = markNamedPart(makeMesh(`ladder_rail_${tag}`, railGeo, matSteelDark));
        rail.position.set(rx, railH * 0.5 + 0.02, L.railZ);
        animGroup.add(rail);

        const foot = makeMesh(`ladder_footplate_${tag}`, footGeo, matSteelBright);
        foot.position.set(rx, 0.018, L.railZ);
        animGroup.add(foot);

        const grabPts = [
            [rx, L.wallH - 0.08, L.railZ],
            [rx, L.wallH + 0.24, L.railZ],
            [rx, L.wallH + 0.34, L.railZ - 0.08],
            [rx, L.wallH + 0.26, 0.02],
            [rx, L.wallH - 0.04, 0.02]
        ];
        const grabGeo = makeTaperedTube(grabPts, 0.021, 16, 8, { profile: 'round', capEnds: true });
        const grab = markNamedPart(makeMesh(`ladder_grab_arch_${tag}`, grabGeo, matHazard));
        animGroup.add(grab);
        grabGeo.dispose();

        for (let bi = 0; bi < bracketYs.length; bi++) {
            const br = makeMesh(`ladder_bracket_${tag}_${bi + 1}`, bracketGeo, matSteelBright);
            br.position.set(rx, bracketYs[bi], 0.09);
            animGroup.add(br);
        }
    }
    railGeo.dispose();
    footGeo.dispose();
    bracketGeo.dispose();

    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ladderW + 0.012, 0.032, 0.036, 0.008, 1, 2.4));
    const gripGeo = makeRoundedBox(L.ladderW * 0.52, 0.038, 0.042, 0.008, 1, 2.4);
    const rungMinY = 0.26;
    const rungMaxY = L.wallH - 0.22;
    for (let i = 0; i < L.rungCount; i++) {
        const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
        const ry = rungMinY + t * (rungMaxY - rungMinY);
        const rung = markNamedPart(makeMesh(`ladder_rung_${i + 1}`, rungGeo, matSteelBright));
        rung.position.set(0, ry, L.railZ);
        animGroup.add(rung);

        if (i === 0 || i === L.rungCount - 1 || i === Math.floor(L.rungCount * 0.5)) {
            const grip = makeMesh(`ladder_rung_grip_${i + 1}`, gripGeo, matHazard);
            grip.position.set(0, ry, L.railZ);
            animGroup.add(grip);
        }
    }
    rungGeo.dispose();
    gripGeo.dispose();

    // 3. Optional Wrap-Around Steel Safety Cage (Structure Knob)
    if (L.hasSafetyCage) {
        const cageTopY = L.wallH - 0.14;
        const hoopCount = L.wallH >= 3.2 ? 4 : 3;
        const rHoop = L.ladderW * 0.5 + 0.12;
        const hoopCenterZ = L.railZ + 0.06;

        for (let hi = 0; hi < hoopCount; hi++) {
            const u = hoopCount > 1 ? hi / (hoopCount - 1) : 0;
            const hy = L.cageStartY + u * (cageTopY - L.cageStartY);
            const hoopPts = [[-L.ladderW * 0.5, hy, L.railZ]];
            const arcSteps = 10;
            for (let s = 0; s <= arcSteps; s++) {
                const ang = Math.PI - (s / arcSteps) * Math.PI;
                const hx = Math.cos(ang) * rHoop;
                const hz = hoopCenterZ + Math.sin(ang) * L.cageDepth;
                hoopPts.push([hx, hy, hz]);
            }
            hoopPts.push([L.ladderW * 0.5, hy, L.railZ]);
            const hoopGeo = makeTaperedTube(hoopPts, 0.015, 18, 6, {
                profile: 'strap',
                aspect: 2.1,
                normalHint: [0, 1, 0],
                capEnds: true
            });
            const hoop = markNamedPart(makeMesh(`cage_hoop_${hi + 1}`, hoopGeo, matSteelDark));
            animGroup.add(hoop);
            hoopGeo.dispose();
        }

        const spineH = cageTopY - L.cageStartY + 0.06;
        const spineY = (L.cageStartY + cageTopY) * 0.5;
        const spineGeo = makeRoundedBox(0.026, spineH, 0.016, 0.004, 1, 2.4);
        const spineAngles = [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75];
        for (let si = 0; si < spineAngles.length; si++) {
            const ang = spineAngles[si];
            const sx = Math.cos(ang) * rHoop;
            const sz = hoopCenterZ + Math.sin(ang) * L.cageDepth;
            const spine = markNamedPart(makeMesh(`cage_spine_${si + 1}`, spineGeo, matSteelBright));
            spine.position.set(sx, spineY, sz);
            spine.rotation.y = ang - Math.PI * 0.5;
            animGroup.add(spine);
        }
        spineGeo.dispose();
    }

    // 4. Hinged Ladder Lockout Security Gate (hinge_mechanism: door_l_pivot)
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.ladderW * 0.5 - 0.018, L.gateBotY, L.railZ + 0.044],
        {
            role: 'door_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-110, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const gateLeafW = L.ladderW + 0.036;
    const hingePin = makeMesh('gate_hinge_barrel', makeRoundedBox(0.034, L.gateH - 0.04, 0.034, 0.010, 1, 2.4), matSteelBright);
    hingePin.position.set(0, L.gateH * 0.5, 0);
    doorOff.add(hingePin);

    const gatePlate = markNamedPart(makeMesh(
        'gate_lockout_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(gateLeafW - 0.02, L.gateH, 0.032, 0.008, 2, 2.4)),
        matSteelDark
    ));
    gatePlate.position.set(gateLeafW * 0.5, L.gateH * 0.5, 0);
    doorOff.add(gatePlate);

    const gateBarGeo = makeRoundedBox(gateLeafW - 0.04, 0.044, 0.046, 0.006, 1, 2.4);
    for (const [bi, by] of [[1, 0.12], [2, L.gateH - 0.12]]) {
        const bar = makeMesh(`gate_brace_bar_${bi}`, gateBarGeo, matSteelBright);
        bar.position.set(gateLeafW * 0.5, by, 0);
        doorOff.add(bar);
    }
    gateBarGeo.dispose();

    const gateLatch = markNamedPart(makeMesh(
        'gate_padlock_handle',
        makeRoundedBox(0.042, 0.12, 0.068, 0.008, 1, 2.4),
        matHazard
    ));
    gateLatch.position.set(gateLeafW - 0.045, L.gateH * 0.5, 0.028);
    doorOff.add(gateLatch);

    mountSurfaceDecal('gate_hazard_decal', gatePlate, matGateDecal, [gateLeafW * 0.78, 0.24], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: doorOff
    });

    // 5. Asymmetric Hero Accents: Sector Stencil Sign (Left Pier) & Bulkhead Emergency Lamp (Right Pier)
    const signBacking = markNamedPart(makeMesh(
        'bunker_sector_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.26, 0.024, 0.006, 1, 2.4)),
        matSteelDark
    ));
    signBacking.position.set(-0.73, L.wallH - 0.66, L.wallD * 0.5 + 0.012);
    animGroup.add(signBacking);

    mountSurfaceDecal('bunker_sector_decal', signBacking, matSectorDecal, [0.30, 0.22], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const lampX = 0.74;
    const lampY = L.wallH - 0.62;
    const lampZ = L.wallD * 0.5 + 0.022;
    const lampBase = markNamedPart(makeMesh(
        'bulkhead_lamp_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.056, 0.016, 2, 2.4)),
        matSteelDark
    ));
    lampBase.position.set(lampX, lampY, lampZ);
    animGroup.add(lampBase);

    const lampCore = markNamedPart(makeMesh(
        'bulkhead_lamp_dome',
        makeRoundedBox(0.10, 0.14, 0.068, 0.028, 2, 2.2),
        matLampCore,
        false
    ));
    lampCore.position.set(lampX, lampY, lampZ + 0.032);
    animGroup.add(lampCore);

    const lampGuardGeo = makeRoundedBox(0.125, 0.016, 0.088, 0.004, 1, 2.4);
    for (const [gi, gy] of [[1, -0.042], [2, 0.042]]) {
        const gd = makeMesh(`bulkhead_lamp_guard_${gi}`, lampGuardGeo, matSteelBright);
        gd.position.set(lampX, lampY + gy, lampZ + 0.036);
        animGroup.add(gd);
    }
    lampGuardGeo.dispose();

    makeStrutBetween(
        'bulkhead_lamp_conduit',
        [lampX, lampY + 0.09, lampZ],
        [lampX, L.wallH - L.corniceH + 0.04, lampZ],
        0.016,
        matSteelBright,
        { radialSeg: 8, parent: animGroup }
    );

    // 6. Standard Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.73, 1.42, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_bunker_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_ladder_gate', type: 'box', parentNode: doorPivot, layer: 'mechanism' });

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