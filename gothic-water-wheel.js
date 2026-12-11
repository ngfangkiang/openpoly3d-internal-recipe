// Asset: gothic_water_wheel | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Victorian Gothic overshot water wheel diorama with pointed-arch stone abutment,
// rose-window spoke tracery, millrace trough, and optional aqueduct flume & gas lantern.

export const meta = {
    id: 'gothic_water_wheel',
    name: 'Gothic Water Wheel',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'water_mill', 'night_windows', 'pipe_ports'],
    sceneTags: ['gothic', 'victorian', 'water_wheel', 'mill', 'stone', 'rotary', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_slate', options: ['cathedral_slate', 'iron_moss', 'crimson_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucketCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        wheelRadius: { type: 'number', group: 'proportion', default: 1.25, min: 1.0, max: 1.5, step: 0.125 },
        hasAqueductAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Slate Mill', values: { colorway: 'cathedral_slate', accentColor: '', bucketCount: 12, wheelRadius: 1.25, hasAqueductAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Moss Wheel', values: { colorway: 'iron_moss', accentColor: '', bucketCount: 8, wheelRadius: 1.0, hasAqueductAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Abbey Overshot', values: { colorway: 'crimson_abbey', accentColor: '', bucketCount: 16, wheelRadius: 1.5, hasAqueductAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Millrace', values: { colorway: 'cathedral_slate', accentColor: '#FF9E2C', bucketCount: 14, wheelRadius: 1.25, hasAqueductAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open River Mill Wheel', values: { colorway: 'crimson_abbey', accentColor: '#FF8A3D', bucketCount: 10, wheelRadius: 1.375, hasAqueductAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_stone_bridge', 'victorian_gas_lamp', 'gothic_clock_tower', 'medieval_stone_millhouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_slate', 'iron_moss', 'crimson_abbey'], 'cathedral_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucketCount = clampInt(options.bucketCount, 8, 16, 12);
    const wheelRadius = clamp(options.wheelRadius, 1.0, 1.5, 1.25);
    const hasAqueductAndLantern = options.hasAqueductAndLantern !== undefined ? Boolean(options.hasAqueductAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bucketCount, wheelRadius, hasAqueductAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cathedral_slate: {
            stone: '#6D7480', stoneDark: '#474D58', wood: '#6B462B', roof: '#384454',
            iron: '#343A44', brass: '#C99A48', water: '#2D7F94', moss: '#477D49', glow: '#FF9E2C'
        },
        iron_moss: {
            stone: '#626E68', stoneDark: '#3E4844', wood: '#584230', roof: '#2E4A42',
            iron: '#2C343A', brass: '#B89852', water: '#28757A', moss: '#4D8A4E', glow: '#42E3B4'
        },
        crimson_abbey: {
            stone: '#7A7276', stoneDark: '#4E464C', wood: '#5E3828', roof: '#6E2C38',
            iron: '#36343C', brass: '#D4A24C', water: '#2E6F8E', moss: '#4A7348', glow: '#FF8A3D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheelVal = wheelRadius * S;
    const wheelWVal = 0.56 * S;
    const plinthHVal = 0.24 * S;
    const wheelZVal = 0.44 * S;
    const millWallDVal = 1.32 * S;
    const millWallWVal = Math.max(2.35 * S, rWheelVal * 1.92);
    const millWallZVal = wheelZVal - wheelWVal * 0.5 - 0.22 * S - millWallDVal * 0.5;
    const axleYVal = plinthHVal + 0.12 * S + rWheelVal;
    const millWallHVal = axleYVal + rWheelVal * 0.72 - plinthHVal;
    const pierZVal = wheelZVal + wheelWVal * 0.5 + 0.34 * S;
    const frontEdgeZ = pierZVal + 0.54 * S;
    const backEdgeZ = millWallZVal - millWallDVal * 0.5 - 0.36 * S;
    const plinthDVal = frontEdgeZ - backEdgeZ;
    const plinthZVal = (frontEdgeZ + backEdgeZ) * 0.5;
    const plinthWVal = Math.max(3.65 * S, rWheelVal * 2.86);

    const L = strictLayout({
        S,
        bucketCount,
        spokeCount: Math.max(6, Math.floor(bucketCount * 0.5)),
        rWheel: rWheelVal,
        rRimOuter: rWheelVal * 0.94,
        rRimInner: rWheelVal * 0.77,
        rTracery: rWheelVal * 0.46,
        rHub: 0.24 * S,
        rAxle: 0.115 * S,
        rGear: 0.36 * S,
        wheelW: wheelWVal,
        wheelZ: wheelZVal,
        axleY: axleYVal,
        plinthW: plinthWVal,
        plinthH: plinthHVal,
        plinthD: plinthDVal,
        plinthZ: plinthZVal,
        millWallW: millWallWVal,
        millWallH: millWallHVal,
        millWallD: millWallDVal,
        millWallZ: millWallZVal,
        roofW: millWallWVal + 0.48 * S,
        roofD: millWallDVal + 0.52 * S,
        pitchH: 1.18 * S,
        roofThick: 0.14 * S,
        roofSag: Math.min(0.11, roleProfile.roofSag || 0.08) * S,
        pierW: 0.58 * S,
        pierD: 0.46 * S,
        pierZ: pierZVal,
        pierH: axleYVal - plinthHVal + 0.06 * S,
        troughHalfZ: wheelWVal * 0.5 + 0.20 * S,
        flumeY: axleYVal + rWheelVal + 0.18 * S
    });

    const matStone = makeMat('mat_gww_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matStoneDark = makeMat('mat_gww_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.86, metalness: 0.04, weathering: 'subtle' });
    const matWood = makeMat('mat_gww_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matRoof = makeMat('mat_gww_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.08, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_gww_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_gww_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matWheelWood = makeMat('mat_gww_wheel_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, aoAxis: 'radial_z' });
    const matWheelIron = makeMat('mat_gww_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z' });
    const matWheelBrass = makeMat('mat_gww_wheel_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matWater = makeMat('mat_gww_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.84, depthWrite: false });
    const matMoss = makeMat('mat_gww_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_gww_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gww_stone) matByName.mat_gww_stone.color.set(p.stone);
        if (matByName.mat_gww_stone_dark) matByName.mat_gww_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gww_wood) matByName.mat_gww_wood.color.set(p.wood);
        if (matByName.mat_gww_wheel_wood) matByName.mat_gww_wheel_wood.color.set(p.wood);
        if (matByName.mat_gww_roof) matByName.mat_gww_roof.color.set(p.roof);
        if (matByName.mat_gww_iron) matByName.mat_gww_iron.color.set(p.iron);
        if (matByName.mat_gww_wheel_iron) matByName.mat_gww_wheel_iron.color.set(p.iron);
        if (matByName.mat_gww_brass) matByName.mat_gww_brass.color.set(p.brass);
        if (matByName.mat_gww_wheel_brass) matByName.mat_gww_wheel_brass.color.set(p.brass);
        if (matByName.mat_gww_water) matByName.mat_gww_water.color.set(p.water);
        if (matByName.mat_gww_moss) matByName.mat_gww_moss.color.set(p.moss);
        if (matByName.mat_gww_glow) {
            matByName.mat_gww_glow.color.set(g);
            setDayEmissive(matByName.mat_gww_glow, g, 0.22);
            setNightEmissive(matByName.mat_gww_glow, g, 1.55);
        }
    });

    // 1. Stepped Gothic Diorama Plinth & Millrace Water Trough
    const plinthSkirt = makeMesh('gww_plinth_skirt', makeRoundedBox(L.plinthW + 0.14 * S, 0.09 * S, L.plinthD + 0.14 * S, 0.03 * S, 2, 2.45), matStoneDark);
    plinthSkirt.position.set(0, 0.045 * S, L.plinthZ);
    animGroup.add(plinthSkirt);

    const plinth = markNamedPart(makeMesh('gww_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5 + 0.01 * S, L.plinthZ);
    animGroup.add(plinth);

    const waterChannel = markNamedPart(makeMesh('gww_millrace_water', makeRoundedBox(L.plinthW - 0.18 * S, 0.15 * S, L.troughHalfZ * 1.92, 0.02 * S, 2, 2.5), matWater, false));
    waterChannel.position.set(0, L.plinthH + 0.08 * S, L.wheelZ);
    animGroup.add(waterChannel);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.16 * S, 0.24 * S, 0.16 * S, 0.028 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const curb = makeMesh(`gww_trough_curb_${sz > 0 ? 'f' : 'b'}`, curbGeo, matStoneDark);
        curb.position.set(0, L.plinthH + 0.11 * S, L.wheelZ + sz * (L.troughHalfZ + 0.06 * S));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Gothic Stone Mill Abutment Wall, Buttresses, Flared Roof & Lancet Windows
    const wallBaseY = L.plinthH - 0.02 * S;
    const millWall = markNamedPart(makeMesh('gww_mill_wall', makeRoundedBox(L.millWallW, L.millWallH, L.millWallD, 0.06 * S, 2, 2.45, 0.94), matStone));
    millWall.position.set(0, wallBaseY + L.millWallH * 0.5, L.millWallZ);
    animGroup.add(millWall);

    const dadoBase = makeMesh('gww_mill_dado', makeRoundedBox(L.millWallW + 0.10 * S, 0.52 * S, L.millWallD + 0.10 * S, 0.04 * S, 2, 2.5), matStoneDark);
    dadoBase.position.set(0, wallBaseY + 0.26 * S, L.millWallZ);
    animGroup.add(dadoBase);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.millWallH * 0.86, 0.34 * S, 0.035 * S, 2, 2.5, 0.78));
    const buttressCapGeo = makeRoundedBox(0.36 * S, 0.12 * S, 0.38 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = sx * (L.millWallW * 0.48);
            const bz = L.millWallZ + sz * (L.millWallD * 0.48);
            const bt = makeMesh(`gww_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matStoneDark);
            bt.position.set(bx, wallBaseY + L.millWallH * 0.43, bz);
            const cap = makeMesh(`gww_buttress_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressCapGeo, matStone);
            cap.position.set(bx, wallBaseY + L.millWallH * 0.87, bz);
            animGroup.add(bt, cap);
        }
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    const roofBaseY = wallBaseY + L.millWallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('gww_mill_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, L.millWallZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('gww_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matStoneDark);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.millWallZ);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.04 * S, 0.14 * S], [0.07 * S, 0.20 * S], [0.025 * S, 0.36 * S], [0, 0.44 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`gww_roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(sx * (L.roofW * 0.42), roofBaseY + L.pitchH + 0.12 * S, L.millWallZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.millWallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.millWallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`gww_mill_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matStone);
        gable.position.set(sgn * (L.millWallW * 0.45), roofBaseY, L.millWallZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Pointed Gothic Lancet Windows (Side +X & Back -Z for 4-view richness)
    const lancetFramePts = [
        [-0.26 * S, 0], [-0.26 * S, 0.56 * S], [-0.17 * S, 0.78 * S], [0, 0.94 * S],
        [0.17 * S, 0.78 * S], [0.26 * S, 0.56 * S], [0.26 * S, 0]
    ];
    const lancetGlassPts = [
        [-0.18 * S, 0.06 * S], [-0.18 * S, 0.54 * S], [-0.11 * S, 0.71 * S], [0, 0.83 * S],
        [0.11 * S, 0.71 * S], [0.18 * S, 0.54 * S], [0.18 * S, 0.06 * S]
    ];
    const lancetFrameGeo = makeBeveledExtrude(lancetFramePts, 0.14 * S, 0.018 * S, { axis: 'z', bevelSegments: 1 });
    const lancetGlassGeo = makeBeveledExtrude(lancetGlassPts, 0.05 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    const lancetSillGeo = makeRoundedBox(0.64 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const lancetY = wallBaseY + L.millWallH * 0.48;
    const taperAtLancet = 1 - 0.06 * ((lancetY - wallBaseY) / L.millWallH);
    const lancetPlacements = [
        ['side_r', L.millWallW * 0.5 * taperAtLancet + 0.01 * S, L.millWallZ, Math.PI * 0.5],
        ['back_l', 0.58 * S, L.millWallZ - L.millWallD * 0.5 * taperAtLancet - 0.01 * S, Math.PI]
    ];
    for (const [tag, wx, wz, ry] of lancetPlacements) {
        const lf = makeMesh(`gww_lancet_frame_${tag}`, lancetFrameGeo, matStoneDark);
        lf.position.set(wx, lancetY, wz);
        lf.rotation.y = ry;
        const lg = makeMesh(`gww_lancet_glass_${tag}`, lancetGlassGeo, matGlow, false);
        lg.position.set(wx + Math.sin(ry) * 0.055 * S, lancetY, wz + Math.cos(ry) * 0.055 * S);
        lg.rotation.y = ry;
        const ls = makeMesh(`gww_lancet_sill_${tag}`, lancetSillGeo, matStone);
        ls.position.set(wx + Math.sin(ry) * 0.04 * S, lancetY - 0.03 * S, wz + Math.cos(ry) * 0.04 * S);
        ls.rotation.y = ry;
        animGroup.add(lf, lg, ls);
    }
    lancetFrameGeo.dispose();
    lancetGlassGeo.dispose();
    lancetSillGeo.dispose();

    // 3. Main Cast-Iron Axle Bridge & Rear Power-Transfer Gear (Back-3/4 Focal)
    const axleLen = L.pierZ - (L.millWallZ - L.millWallD * 0.5) + 0.26 * S;
    const axleMidZ = (L.pierZ + (L.millWallZ - L.millWallD * 0.5)) * 0.5;
    const axleGeo = makeLatheProfile([[0, -axleLen * 0.5], [L.rAxle, -axleLen * 0.5], [L.rAxle, axleLen * 0.5], [0, axleLen * 0.5]], 12);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('gww_main_axle_shaft', axleGeo, matIron));
    axleShaft.position.set(0, L.axleY, axleMidZ);
    animGroup.add(axleShaft);
    axleGeo.dispose();

    const wallCollarGeo = makeLatheProfile([[L.rAxle * 0.9, 0], [L.rAxle * 2.0, 0], [L.rAxle * 1.85, 0.10 * S], [L.rAxle * 1.4, 0.16 * S], [L.rAxle * 0.9, 0.16 * S]], 12);
    wallCollarGeo.rotateX(Math.PI * 0.5);
    const wallCollarF = makeMesh('gww_axle_collar_f', wallCollarGeo, matIron);
    wallCollarF.position.set(0, L.axleY, L.millWallZ + L.millWallD * 0.5 - 0.04 * S);
    const wallCollarB = makeMesh('gww_axle_collar_b', wallCollarGeo, matIron);
    wallCollarB.rotation.y = Math.PI;
    wallCollarB.position.set(0, L.axleY, L.millWallZ - L.millWallD * 0.5 + 0.04 * S);
    animGroup.add(wallCollarF, wallCollarB);
    wallCollarGeo.dispose();

    const backGearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.millWallZ - L.millWallD * 0.5 - 0.14 * S], {
        role: 'drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const backCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45), 0.10 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    backGearPivot.add(markNamedPart(makeMesh('gww_rear_drive_gear', backCogGeo, matWheelBrass)));
    backCogGeo.dispose();

    // 4. Front Stone Bearing Pier & 512px Heraldic Guild Medallion
    const frontPier = markNamedPart(makeMesh('gww_front_bearing_pier', makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.04 * S, 2, 2.5, 0.86), matStone));
    frontPier.position.set(0, wallBaseY + L.pierH * 0.5, L.pierZ);
    animGroup.add(frontPier);

    const pierBaseCollar = makeMesh('gww_pier_base_collar', makeRoundedBox(L.pierW + 0.12 * S, 0.22 * S, L.pierD + 0.12 * S, 0.03 * S, 2, 2.5), matStoneDark);
    pierBaseCollar.position.set(0, wallBaseY + 0.11 * S, L.pierZ);
    const pierCap = makeMesh('gww_pier_cap', makeRoundedBox(L.pierW + 0.08 * S, 0.14 * S, L.pierD + 0.08 * S, 0.03 * S, 2, 2.5), matStoneDark);
    pierCap.position.set(0, wallBaseY + L.pierH + 0.05 * S, L.pierZ);
    animGroup.add(pierBaseCollar, pierCap);

    const pillowBlock = makeMesh('gww_pillow_block', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.24 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matIron);
    pillowBlock.position.set(0, L.axleY + 0.02 * S, L.pierZ);
    const axleCapGeo = makeLatheProfile([[0, 0], [L.rAxle * 1.45, 0], [L.rAxle * 1.35, 0.07 * S], [L.rAxle * 0.7, 0.12 * S], [0, 0.14 * S]], 12);
    axleCapGeo.rotateX(Math.PI * 0.5);
    const axleEndCap = makeMesh('gww_axle_end_cap', axleCapGeo, matBrass);
    axleEndCap.position.set(0, L.axleY, L.pierZ + L.pierD * 0.5 - 0.02 * S);
    animGroup.add(pillowBlock, axleEndCap);
    axleCapGeo.dispose();

    const heraldryMat = makeCanvasDecal('mat_gww_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('gww_pier_guild_seal', frontPier, heraldryMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, -0.08 * S], surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Hero Spinning Gothic Water Wheel (Centered at rotor_pivot [0, axleY, wheelZ], spinAxis: 'z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
        role: 'water_wheel_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimSegs = 28;
    const outerRingPts = [];
    const innerRingPts = [];
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rRimOuter, Math.sin(a) * L.rRimOuter]);
        innerRingPts.push([Math.cos(a) * L.rRimInner, Math.sin(a) * L.rRimInner]);
    }
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, 0.085 * S, 0.014 * S, {
        axis: 'z', holes: [innerRingPts], bevelSegments: 1
    }));
    const ironBandGeo = new THREE.TorusGeometry(L.rRimOuter + 0.012 * S, 0.022 * S, 8, rimSegs);
    for (const sz of [-1, 1]) {
        const zRim = sz * (L.wheelW * 0.43);
        const shroud = markNamedPart(makeMesh(`gww_wheel_shroud_${sz > 0 ? 'f' : 'b'}`, shroudGeo, matWheelWood));
        shroud.position.set(0, 0, zRim);
        const band = makeMesh(`gww_wheel_iron_band_${sz > 0 ? 'f' : 'b'}`, ironBandGeo, matWheelIron);
        band.position.set(0, 0, zRim);
        rotorPivot.add(shroud, band);
    }
    shroudGeo.dispose();
    ironBandGeo.dispose();

    // Central Iron-Bound Wheel Hub
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rHub * 0.85, -L.wheelW * 0.56], [L.rHub, -L.wheelW * 0.42],
        [L.rHub * 1.08, 0], [L.rHub, L.wheelW * 0.42], [L.rHub * 0.85, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gww_wheel_hub', hubGeo, matWheelIron)));
    hubGeo.dispose();

    const hubCollarGeo = new THREE.TorusGeometry(L.rHub * 1.02, 0.026 * S, 8, 16);
    for (const sz of [-1, 1]) {
        const hc = makeMesh(`gww_hub_ring_${sz > 0 ? 'f' : 'b'}`, hubCollarGeo, matWheelBrass);
        hc.position.set(0, 0, sz * (L.wheelW * 0.36));
        rotorPivot.add(hc);
    }
    hubCollarGeo.dispose();

    // Radial Gothic Spokes & Cathedral Rose-Window Tracery Arches
    const spokeLen = L.rRimInner - L.rHub * 0.65 + 0.08 * S;
    const spokeMidR = L.rHub * 0.65 + spokeLen * 0.5 - 0.04 * S;
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, spokeLen, 0.075 * S, 0.015 * S, 1, 2.5));
    const rivetGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.6);
    const traceryGeo = new THREE.TorusGeometry(L.rTracery, 0.024 * S, 8, 24);
    for (const sz of [-1, 1]) {
        const zPlane = sz * (L.wheelW * 0.34);
        const trRing = makeMesh(`gww_tracery_ring_${sz > 0 ? 'f' : 'b'}`, traceryGeo, matWheelIron);
        trRing.position.set(0, 0, zPlane);
        rotorPivot.add(trRing);
        for (let k = 0; k < L.spokeCount; k++) {
            const a = (k / L.spokeCount) * Math.PI * 2;
            const sp = makeMesh(`gww_spoke_${sz > 0 ? 'f' : 'b'}_${k + 1}`, spokeGeo, matWheelWood);
            sp.position.set(Math.cos(a) * spokeMidR, Math.sin(a) * spokeMidR, zPlane);
            sp.rotation.z = a - Math.PI * 0.5;
            rotorPivot.add(sp);

            const rv = makeMesh(`gww_rim_rivet_${sz > 0 ? 'f' : 'b'}_${k + 1}`, rivetGeo, matWheelBrass);
            rv.position.set(Math.cos(a) * ((L.rRimOuter + L.rRimInner) * 0.5), Math.sin(a) * ((L.rRimOuter + L.rRimInner) * 0.5), sz * (L.wheelW * 0.48));
            rv.rotation.z = a;
            rotorPivot.add(rv);

            // Gothic pointed-arch iron tracery struts between adjacent spokes
            const aNext = ((k + 1) / L.spokeCount) * Math.PI * 2;
            const aMid = (a + aNext) * 0.5;
            const pLeft = [Math.cos(a) * L.rTracery, Math.sin(a) * L.rTracery, zPlane];
            const pApex = [Math.cos(aMid) * (L.rRimInner * 0.96), Math.sin(aMid) * (L.rRimInner * 0.96), zPlane];
            const pRight = [Math.cos(aNext) * L.rTracery, Math.sin(aNext) * L.rTracery, zPlane];
            makeStrutBetween(`gww_arch_l_${sz > 0 ? 'f' : 'b'}_${k + 1}`, pLeft, pApex, 0.018 * S, matWheelIron, { parent: rotorPivot, embed: 0.015 * S });
            makeStrutBetween(`gww_arch_r_${sz > 0 ? 'f' : 'b'}_${k + 1}`, pRight, pApex, 0.018 * S, matWheelIron, { parent: rotorPivot, embed: 0.015 * S });
        }
    }
    spokeGeo.dispose();
    rivetGeo.dispose();
    traceryGeo.dispose();

    // Overshot Water Buckets / Paddles Spanning Between Shroud Rings
    const bucketR = (L.rRimOuter + L.rRimInner) * 0.52;
    const bucketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, L.wheelW * 0.86, 0.012 * S, 1, 2.5));
    const lipGeo = makeRoundedBox(0.05 * S, 0.062 * S, L.wheelW * 0.88, 0.008 * S, 1, 2.6);
    for (let b = 0; b < L.bucketCount; b++) {
        const a = (b / L.bucketCount) * Math.PI * 2;
        const bx = Math.cos(a) * bucketR;
        const by = Math.sin(a) * bucketR;
        const paddle = makeMesh(`gww_bucket_blade_${b + 1}`, bucketGeo, matWheelWood);
        paddle.position.set(bx, by, 0);
        paddle.rotation.z = a + 0.42;
        rotorPivot.add(paddle);

        const lipR = L.rRimOuter * 0.99;
        const lip = makeMesh(`gww_bucket_lip_${b + 1}`, lipGeo, matWheelIron);
        lip.position.set(Math.cos(a + 0.06) * lipR, Math.sin(a + 0.06) * lipR, 0);
        lip.rotation.z = a + 0.42;
        rotorPivot.add(lip);
    }
    bucketGeo.dispose();
    lipGeo.dispose();

    // 6. Optional Structure: Elevated Gothic Aqueduct Flume & Asymmetric Wrought-Iron Street Lantern
    if (hasAqueductAndLantern) {
        const flumePierX = -L.plinthW * 0.36;
        const flumePierH = L.flumeY - wallBaseY;
        const flumePier = markNamedPart(makeMesh('gww_aqueduct_pier', makeRoundedBox(0.56 * S, flumePierH, 0.56 * S, 0.04 * S, 2, 2.5, 0.88), matStone));
        flumePier.position.set(flumePierX, wallBaseY + flumePierH * 0.5, L.wheelZ);
        const flumePierCap = makeMesh('gww_aqueduct_pier_cap', makeRoundedBox(0.68 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.5), matStoneDark);
        flumePierCap.position.set(flumePierX, L.flumeY - 0.05 * S, L.wheelZ);
        animGroup.add(flumePier, flumePierCap);

        const flumeLen = Math.abs(flumePierX) + 0.46 * S;
        const flumeCenterX = (flumePierX - 0.24 * S + 0.22 * S) * 0.5;
        const flumeFloor = markNamedPart(makeMesh('gww_aqueduct_floor', makeRoundedBox(flumeLen, 0.09 * S, L.wheelW * 0.78, 0.018 * S, 2, 2.5), matWood));
        flumeFloor.position.set(flumeCenterX, L.flumeY + 0.04 * S, L.wheelZ);
        animGroup.add(flumeFloor);

        const flumeSideGeo = makeRoundedBox(flumeLen, 0.24 * S, 0.075 * S, 0.015 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const fs = makeMesh(`gww_aqueduct_side_${sz > 0 ? 'f' : 'b'}`, flumeSideGeo, matWood);
            fs.position.set(flumeCenterX, L.flumeY + 0.16 * S, L.wheelZ + sz * (L.wheelW * 0.36));
            animGroup.add(fs);
        }
        flumeSideGeo.dispose();

        makeStrutBetween('gww_aqueduct_brace', [flumePierX + 0.24 * S, L.flumeY - 0.62 * S, L.wheelZ], [flumePierX + 0.86 * S, L.flumeY + 0.02 * S, L.wheelZ], 0.055 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const flumeWater = makeMesh('gww_aqueduct_water', makeRoundedBox(flumeLen - 0.04 * S, 0.09 * S, L.wheelW * 0.62, 0.015 * S, 1, 2.5), matWater, false);
        flumeWater.position.set(flumeCenterX + 0.02 * S, L.flumeY + 0.13 * S, L.wheelZ);
        animGroup.add(flumeWater);

        const spillPts = [
            [0.18 * S, L.flumeY + 0.12 * S, L.wheelZ],
            [0.34 * S, L.flumeY - 0.02 * S, L.wheelZ],
            [0.44 * S, L.axleY + L.rWheel * 0.88, L.wheelZ]
        ];
        const spillGeo = makeTaperedTube(spillPts, [0.13 * S, 0.11 * S, 0.085 * S], 10, 8, { profile: 'ribbon', aspect: 0.42, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh('gww_water_spill', spillGeo, matWater, false));
        spillGeo.dispose();

        // Asymmetric Victorian Gothic Street Lantern (Clamped strictly inside plinth)
        const lantX = Math.min(L.plinthW * 0.5 - 0.34 * S, L.rWheel + 0.48 * S);
        const lantZ = Math.min(L.plinthZ + L.plinthD * 0.5 - 0.34 * S, L.pierZ + 0.10 * S);
        const lantBase = makeMesh('gww_lantern_pedestal', makeRoundedBox(0.32 * S, 0.30 * S, 0.32 * S, 0.03 * S, 2, 2.5, 0.88), matStoneDark);
        lantBase.position.set(lantX, wallBaseY + 0.15 * S, lantZ);
        const postH = 1.62 * S;
        const postGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.055 * S, 0.25 * S], [0.042 * S, postH * 0.85], [0.065 * S, postH], [0, postH]], 10);
        const lantPost = markNamedPart(makeMesh('gww_lantern_post', postGeo, matIron));
        lantPost.position.set(lantX, wallBaseY + 0.28 * S, lantZ);
        postGeo.dispose();

        const lantGlobeY = wallBaseY + 0.28 * S + postH + 0.15 * S;
        const lantGlass = makeMesh('gww_lantern_glass', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.04 * S, 2, 2.3, 1.15), matGlow, false);
        lantGlass.position.set(lantX, lantGlobeY, lantZ);
        const lantCapGeo = makeLatheProfile([[0, 0], [0.18 * S, 0], [0.14 * S, 0.09 * S], [0.05 * S, 0.20 * S], [0, 0.28 * S]], 8);
        const lantCap = makeMesh('gww_lantern_cap', lantCapGeo, matBrass);
        lantCap.position.set(lantX, lantGlobeY + 0.13 * S, lantZ);
        lantCapGeo.dispose();
        animGroup.add(lantBase, lantPost, lantGlass, lantCap);
    }

    // 7. Grounded Mossy Stone Clusters & Masonry Iron Wall Anchors
    const mossGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.15 });
    const mossSpots = [
        [L.pierW * 0.65, L.pierZ - 0.12 * S],
        [-L.pierW * 0.68, L.pierZ + 0.08 * S],
        [L.millWallW * 0.52, L.millWallZ - 0.25 * S]
    ];
    for (const [idx, [mx, mz]] of mossSpots.entries()) {
        const clampedX = clamp(mx, -L.plinthW * 0.44, L.plinthW * 0.44, mx);
        const clampedZ = clamp(mz, L.plinthZ - L.plinthD * 0.44, L.plinthZ + L.plinthD * 0.44, mz);
        const tuft = makeMesh(`gww_moss_tuft_${idx + 1}`, mossGeo, matMoss);
        tuft.position.set(clampedX, L.plinthH + 0.09 * S, clampedZ);
        tuft.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(tuft);
    }
    mossGeo.dispose();

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.pierZ + L.pierD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.millWallZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [-L.plinthW * 0.5, L.plinthH + 0.10 * S, L.wheelZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.plinthW * 0.5, L.plinthH + 0.10 * S, L.wheelZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, plinthSkirt], { name: 'col_gww_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([millWall, roofMesh], { name: 'col_gww_millhouse', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_gww_wheel', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}