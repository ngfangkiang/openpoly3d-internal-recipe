// Asset: mech_shoulder_missile_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_shoulder_missile_pod',
    name: 'Mech Shoulder Missile Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_pod', 'missile_salvo', 'shoulder_mount'],
    sceneTags: ['mech', 'missile', 'pod', 'shoulder', 'ordnance', 'scifi', 'turret', 'space'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'hazard_olive', 'ace_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellCols: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0, max: 1, step: 0.05 },
        hasTargetPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard 6-Cell Salvo',
            values: { colorway: 'vanguard_slate', accentColor: '', cellCols: 3, openAmount: 0.75, hasTargetPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Cell Pod',
            values: { colorway: 'hazard_olive', accentColor: '', cellCols: 2, openAmount: 0.35, hasTargetPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Cell Barrage',
            values: { colorway: 'ace_white', accentColor: '', cellCols: 4, openAmount: 1.0, hasTargetPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Target Lock',
            values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', cellCols: 3, openAmount: 0.9, hasTargetPod: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Armored Sealed 8-Cell',
            values: { colorway: 'hazard_olive', accentColor: '#FF9E2C', cellCols: 4, openAmount: 0.0, hasTargetPod: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_shoulder_railgun', 'heavy_combat_walker_mech', 'guided_micro_missile', 'orbital_sensor_radar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'hazard_olive', 'ace_white'], 'vanguard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellCols = clampInt(options.cellCols, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0, 1, 0.75);
    const hasTargetPod = options.hasTargetPod !== undefined ? Boolean(options.hasTargetPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellCols, openAmount, hasTargetPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_slate: { armor: '#4B5868', trim: '#2E3642', frame: '#3A414A', chrome: '#C6D1DC', warhead: '#D9433B', rubber: '#22262E', glow: '#00E5FF' },
        hazard_olive: { armor: '#556347', trim: '#394230', frame: '#363C42', chrome: '#C0C8CE', warhead: '#E57A25', rubber: '#23262A', glow: '#FF9E2C' },
        ace_white: { armor: '#DCE3EC', trim: '#38465C', frame: '#3B424D', chrome: '#D4DCE5', warhead: '#D6384B', rubber: '#252932', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cellPitch = 0.21 * S;
    const wallT = 0.068 * S;
    const bayW = cellCols * cellPitch + 0.06 * S;
    const bayH = 2 * cellPitch + 0.06 * S;
    const podW = bayW + wallT * 2;
    const podH = bayH + wallT * 2;
    const podD = 0.92 * S;

    const L = strictLayout({
        S,
        cellCols,
        hasTargetPod,
        cellPitch,
        wallT,
        bayW,
        bayH,
        podW,
        podH,
        podD,
        baseW: 0.72 * S,
        baseH: 0.12 * S,
        baseD: 0.68 * S,
        pylonH: 0.24 * S,
        slewY: 0.36 * S,
        rSlew: 0.24 * S,
        trunnionLocalY: 0.44 * S,
        yokeHalfW: podW * 0.5 + 0.075 * S,
        rTube: 0.082 * S,
        rWarhead: 0.068 * S,
        rBolt: 0.026 * S,
        rLens: 0.064 * S,
        rRadar: 0.105 * S,
        bayFrontZ: podD * 0.5,
        bayRearZ: -podD * 0.5,
        doorH: bayH * 0.5 + 0.024 * S,
        doorT: 0.044 * S,
        openRad: openAmount * (Math.PI * 0.58)
    });

    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.34,
        hdrMetalness: 0.58,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.24,
        hdrMetalness: 0.46
    });
    const matFrame = makeMat('mat_pod_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.36,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_pod_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matWarhead = makeMat('mat_pod_warhead', 'cloth_accent', {
        color: pal.warhead,
        roughness: 0.34,
        metalness: 0.14
    });
    const matRubber = makeMat('mat_pod_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSideStencil = makeCanvasDecal('mat_pod_side_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F0A830';
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 42);
            ctx2d.lineTo(i + 18, h - 42);
            ctx2d.lineTo(i + 4, h - 12);
            ctx2d.lineTo(i - 14, h - 12);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`SALVO-${cellCols * 2}`, w * 0.5, 68, w - 36);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('ORDNANCE POD', w * 0.5, 102, w - 36);
    }, { width: 256, height: 160, roughness: 0.48, metalness: 0.12 });

    const matRearHazard = makeCanvasDecal('mat_pod_rear_hazard', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(6, 6, w - 12, h - 12);
        ctx2d.strokeStyle = '#E57A25';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F4B43A';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BACKBLAST', w * 0.5, 58, w - 36);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('CLEAR ZONE', w * 0.5, 92, w - 36);
    }, { width: 256, height: 120, roughness: 0.52, metalness: 0.1 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_chrome) matByName.mat_pod_chrome.color.set(p.chrome);
        if (matByName.mat_pod_rotor) matByName.mat_pod_rotor.color.set(p.chrome);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.35);
            setNightEmissive(matByName.mat_pod_glow, g, 1.55);
        }
    });

    // ---- 1. Base Shoulder Hardpoint Clamp & Slew Pedestal ----
    const basePlinth = markNamedPart(makeMesh(
        'pod_mount_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const padGeo = makeRoundedBox(0.16 * S, 0.042 * S, L.baseD * 0.86, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`pod_mount_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
        pad.position.set(sx * (L.baseW * 0.36), 0.022 * S, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.026 * S], [L.rBolt * 0.72, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`pod_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.36), L.baseH - 0.008 * S, sz * (L.baseD * 0.34));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pylonRiser = markNamedPart(makeMesh(
        'pod_pylon_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, L.pylonH, 0.44 * S, 0.03 * S, 2, 2.4, 0.88)),
        matTrim
    ));
    pylonRiser.position.set(0, L.baseH + L.pylonH * 0.5 - 0.015 * S, 0);
    animGroup.add(pylonRiser);

    const ribShape = [
        [-0.08 * S, 0],
        [0.10 * S, 0],
        [0.02 * S, L.pylonH * 0.86],
        [-0.08 * S, L.pylonH * 0.86]
    ];
    const ribGeo = makeBeveledExtrude(ribShape, 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`pod_pylon_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matArmor);
        rib.position.set(sx * 0.24 * S, L.baseH - 0.01 * S, 0);
        if (sx < 0) rib.rotation.y = Math.PI;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const slewCollar = makeMesh(
        'pod_slew_collar',
        makeLatheProfile([
            [0, 0], [L.rSlew * 1.08, 0], [L.rSlew * 1.08, 0.038 * S],
            [L.rSlew * 0.94, 0.052 * S], [L.rSlew * 0.94, 0.082 * S], [0, 0.082 * S]
        ], 18),
        matChrome
    );
    slewCollar.position.set(0, L.slewY - 0.048 * S, 0);
    animGroup.add(slewCollar);

    // ---- 2. Turret Yaw Yoke (`turret_yaw_pivot`) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const yokeBase = markNamedPart(makeMesh(
        'pod_yoke_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.06 * S, 0.11 * S, 0.38 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    yokeBase.position.set(0, 0.06 * S, 0);
    turretYawPivot.add(yokeBase);

    const cheekPts = [
        [-0.14 * S, 0],
        [0.14 * S, 0],
        [0.10 * S, L.trunnionLocalY + 0.06 * S],
        [-0.10 * S, L.trunnionLocalY + 0.06 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.082 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const trunnionBossGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.095 * S], [0.048 * S, 0.115 * S], [0, 0.115 * S]], 14);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`pod_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * L.yokeHalfW, 0.08 * S, 0);
        turretYawPivot.add(cheek);

        const boss = makeMesh(`pod_trunnion_boss_${sx > 0 ? 'l' : 'r'}`, trunnionBossGeo, matChrome);
        boss.rotation.z = -sx * Math.PI * 0.5;
        boss.position.set(sx * (L.yokeHalfW - 0.03 * S), L.trunnionLocalY, 0);
        turretYawPivot.add(boss);
    }
    cheekGeo.dispose();
    trunnionBossGeo.dispose();

    // ---- 3. Launcher Elevation Cradle (`barrel_pitch_pivot`) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 12] }
    }));

    buildTelescopingPiston(
        'pod_elev_piston',
        turretYawPivot,
        [0, 0.10 * S, 0.14 * S],
        barrelPitchPivot,
        [0, -L.podH * 0.5 + 0.03 * S, 0.24 * S],
        [0.034 * S, 0.020 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.55 }
    );

    // ---- 4. Hollow Armored Launcher Housing (Zero Blind Sealed Door) ----
    const hullTop = markNamedPart(makeMesh(
        'pod_hull_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.wallT, L.podD, 0.020 * S, 2, 2.55)),
        matArmor
    ));
    hullTop.position.set(0, L.bayH * 0.5 + L.wallT * 0.5, 0);
    barrelPitchPivot.add(hullTop);

    const hullBot = markNamedPart(makeMesh(
        'pod_hull_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.wallT, L.podD, 0.020 * S, 2, 2.55)),
        matArmor
    ));
    hullBot.position.set(0, -(L.bayH * 0.5 + L.wallT * 0.5), 0);
    barrelPitchPivot.add(hullBot);

    const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.bayH + 0.016 * S, L.podD - 0.014 * S, 0.016 * S, 2, 2.5));
    const sideArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.podH * 0.68, L.podD * 0.72, 0.012 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const wall = makeMesh(`pod_hull_side_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matArmor);
        wall.position.set(sx * (L.bayW * 0.5 + L.wallT * 0.5), 0, 0);
        barrelPitchPivot.add(wall);

        const cheekPlate = markNamedPart(makeMesh(`pod_side_armor_${sx > 0 ? 'l' : 'r'}`, sideArmorGeo, matTrim));
        cheekPlate.position.set(sx * (L.podW * 0.5 + 0.012 * S), 0, -0.02 * S);
        barrelPitchPivot.add(cheekPlate);

        if (sx < 0) {
            mountSurfaceDecal('pod_decal_side', cheekPlate, matSideStencil, [0.34 * S, 0.21 * S], {
                face: '-x',
                offsetUV: [0, 0.01 * S],
                surfaceOffset: 0.005 * S,
                conformToSurface: 'auto',
                parent: barrelPitchPivot
            });
        }
    }
    sideWallGeo.dispose();
    sideArmorGeo.dispose();

    const bulkhead = makeMesh(
        'pod_bay_bulkhead',
        makeRoundedBox(L.bayW + 0.02 * S, L.bayH + 0.02 * S, 0.22 * S, 0.014 * S, 1, 2.4),
        matFrame
    );
    bulkhead.position.set(0, 0, L.bayRearZ + 0.24 * S);
    barrelPitchPivot.add(bulkhead);

    // Top structural ribs & lifting lugs (top_down polish)
    const topRibGeo = makeRoundedBox(L.podW * 0.88, 0.036 * S, 0.075 * S, 0.010 * S, 1, 2.5);
    for (const zPos of [-0.26 * S, 0.24 * S]) {
        const rib = makeMesh(`pod_top_rib_${zPos > 0 ? 'f' : 'b'}`, topRibGeo, matTrim);
        rib.position.set(0, L.podH * 0.5 + 0.014 * S, zPos);
        barrelPitchPivot.add(rib);
    }
    topRibGeo.dispose();

    const lugGeo = makeRoundedBox(0.055 * S, 0.042 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`pod_top_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matChrome);
            lug.position.set(sx * (L.podW * 0.36), L.podH * 0.5 + 0.018 * S, sz * 0.36 * S);
            barrelPitchPivot.add(lug);
        }
    }
    lugGeo.dispose();

    // Rear Exhaust Blast Recess & Deflector Hood (back_34 polish)
    const rearBlastPanel = markNamedPart(makeMesh(
        'pod_rear_blast_panel',
        makeRecessedPanel(L.bayW + 0.02 * S, L.bayH + 0.01 * S, 0.14 * S, 0.042 * S, 0.075 * S, 0.010 * S, { face: '-z' }),
        matFrame
    ));
    rearBlastPanel.position.set(0, 0, L.bayRearZ + 0.06 * S);
    barrelPitchPivot.add(rearBlastPanel);

    const ventBarGeo = makeRoundedBox(L.bayW * 0.82, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const vy = (v - 1) * (L.bayH * 0.26);
        const vent = makeMesh(`pod_rear_louver_${v + 1}`, ventBarGeo, matRubber);
        vent.position.set(0, vy, L.bayRearZ + 0.012 * S);
        vent.rotation.x = 0.28;
        barrelPitchPivot.add(vent);
    }
    ventBarGeo.dispose();

    const rearHood = makeMesh(
        'pod_exhaust_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podW * 0.90, 0.046 * S, 0.18 * S, 0.012 * S, 1, 2.5)),
        matTrim
    );
    rearHood.position.set(0, L.podH * 0.5 - 0.02 * S, L.bayRearZ - 0.05 * S);
    rearHood.rotation.x = -0.26;
    barrelPitchPivot.add(rearHood);

    mountSurfaceDecal('pod_decal_rear', rearHood, matRearHazard, [0.30 * S, 0.13 * S], {
        face: '+y',
        offsetUV: [0, 0],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: barrelPitchPivot
    });

    // ---- 5. Missile Launch Tubes & Seated Warheads ----
    const tubeLen = L.podD * 0.60;
    const tubeGeo = makeLatheProfile([
        [0, -tubeLen * 0.5],
        [L.rTube, -tubeLen * 0.5],
        [L.rTube, tubeLen * 0.5 - 0.018 * S],
        [L.rTube * 1.10, tubeLen * 0.5 - 0.012 * S],
        [L.rTube * 1.10, tubeLen * 0.5],
        [L.rTube * 0.80, tubeLen * 0.5],
        [L.rTube * 0.80, -tubeLen * 0.35],
        [0, -tubeLen * 0.35]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0],
        [L.rWarhead, 0],
        [L.rWarhead, 0.055 * S],
        [L.rWarhead * 0.84, 0.125 * S],
        [L.rWarhead * 0.44, 0.195 * S],
        [0, 0.235 * S]
    ], 14);
    warheadGeo.rotateX(Math.PI * 0.5);

    for (let row = 0; row < 2; row++) {
        const cy = (row === 0 ? 0.5 : -0.5) * L.cellPitch;
        for (let col = 0; col < L.cellCols; col++) {
            const cx = (col - (L.cellCols - 1) * 0.5) * L.cellPitch;
            const tube = makeMesh(`pod_tube_r${row + 1}_c${col + 1}`, tubeGeo, matFrame);
            tube.position.set(cx, cy, 0.08 * S);
            barrelPitchPivot.add(tube);

            const warhead = makeMesh(`pod_warhead_r${row + 1}_c${col + 1}`, warheadGeo, matWarhead);
            warhead.position.set(cx, cy, L.bayFrontZ - 0.25 * S);
            barrelPitchPivot.add(warhead);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();

    // ---- 6. Articulated Armored Blast Doors (`hatch_top_pivot`, `hatch_bot_pivot`) ----
    const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.05 * S, L.doorH, L.doorT, 0.012 * S, 2, 2.5));
    const doorBarGeo = makeRoundedBox(L.bayW * 0.72, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const hingeGeo = makeLatheProfile([[0, -0.042 * S], [0.028 * S, -0.042 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);

    const hatchTopPivot = markNamedPart(mountPivotAtLocal('hatch_top_pivot', barrelPitchPivot, [0, L.bayH * 0.5 + 0.024 * S, L.bayFrontZ + 0.01 * S], {
        role: 'blast_door_top',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-115, 0] },
        defaultOpenRatio: openAmount
    }));
    const hatchTopOffset = makeOffsetGroup(hatchTopPivot, 'hatch_top_offset', { rot: [-L.openRad, 0, 0] });
    const topDoorMesh = makeMesh('pod_door_top', doorGeo, matArmor);
    topDoorMesh.position.set(0, -L.doorH * 0.5, L.doorT * 0.5);
    const topDoorBar = makeMesh('pod_door_top_bar', doorBarGeo, matTrim);
    topDoorBar.position.set(0, -L.doorH * 0.52, L.doorT + 0.008 * S);
    hatchTopOffset.add(topDoorMesh, topDoorBar);

    const hatchBotPivot = markNamedPart(mountPivotAtLocal('hatch_bot_pivot', barrelPitchPivot, [0, -(L.bayH * 0.5 + 0.024 * S), L.bayFrontZ + 0.01 * S], {
        role: 'blast_door_bot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 115] },
        defaultOpenRatio: openAmount
    }));
    const hatchBotOffset = makeOffsetGroup(hatchBotPivot, 'hatch_bot_offset', { rot: [L.openRad, 0, 0] });
    const botDoorMesh = makeMesh('pod_door_bot', doorGeo, matArmor);
    botDoorMesh.position.set(0, L.doorH * 0.5, L.doorT * 0.5);
    const botDoorBar = makeMesh('pod_door_bot_bar', doorBarGeo, matTrim);
    botDoorBar.position.set(0, L.doorH * 0.52, L.doorT + 0.008 * S);
    hatchBotOffset.add(botDoorMesh, botDoorBar);

    for (const sx of [-1, 1]) {
        const hTop = makeMesh(`pod_hinge_top_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
        hTop.position.set(sx * (L.bayW * 0.34), L.bayH * 0.5 + 0.024 * S, L.bayFrontZ + 0.01 * S);
        barrelPitchPivot.add(hTop);

        const hBot = makeMesh(`pod_hinge_bot_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
        hBot.position.set(sx * (L.bayW * 0.34), -(L.bayH * 0.5 + 0.024 * S), L.bayFrontZ + 0.01 * S);
        barrelPitchPivot.add(hBot);
    }
    doorGeo.dispose();
    doorBarGeo.dispose();
    hingeGeo.dispose();

    // ---- 7. Right-Flank Status Telemetry Module (-X) ----
    const statusHousing = makeMesh(
        'pod_status_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.14 * S, 0.24 * S, 0.012 * S, 1, 2.5)),
        matFrame
    );
    statusHousing.position.set(-(L.podW * 0.5 + 0.036 * S), L.podH * 0.24, 0.22 * S);
    barrelPitchPivot.add(statusHousing);

    const statusLed = makeMesh(
        'pod_status_led',
        makeRoundedBox(0.022 * S, 0.032 * S, 0.16 * S, 0.006 * S, 1, 2.4),
        matGlow,
        false
    );
    statusLed.position.set(-(L.podW * 0.5 + 0.058 * S), L.podH * 0.24, 0.22 * S);
    barrelPitchPivot.add(statusLed);

    // ---- 8. Asymmetric Left-Flank Optical Targeting & Rotary Radar Pod (+X) ----
    if (L.hasTargetPod) {
        const sensorX = L.podW * 0.5 + 0.17 * S;
        const sensorY = L.podH * 0.12;
        const sensorZ = 0.06 * S;

        makeStrutBetween('pod_sensor_strut_f', [L.podW * 0.48, sensorY, sensorZ + 0.12 * S], [sensorX - 0.08 * S, sensorY, sensorZ + 0.12 * S], 0.028 * S, matFrame, { embed: 0.02 * S, parent: barrelPitchPivot });
        makeStrutBetween('pod_sensor_strut_b', [L.podW * 0.48, sensorY, sensorZ - 0.12 * S], [sensorX - 0.08 * S, sensorY, sensorZ - 0.12 * S], 0.028 * S, matFrame, { embed: 0.02 * S, parent: barrelPitchPivot });

        const sensorHousing = markNamedPart(makeMesh(
            'pod_sensor_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.44 * S, 0.024 * S, 2, 2.5)),
            matTrim
        ));
        sensorHousing.position.set(sensorX, sensorY, sensorZ);
        barrelPitchPivot.add(sensorHousing);

        const lensBezelGeo = makeLatheProfile([
            [0, 0], [L.rLens * 1.18, 0], [L.rLens * 1.18, 0.048 * S],
            [L.rLens * 0.88, 0.048 * S], [L.rLens * 0.88, 0.012 * S], [0, 0.012 * S]
        ], 14);
        lensBezelGeo.rotateX(Math.PI * 0.5);
        const lensBezel = makeMesh('pod_sensor_bezel', lensBezelGeo, matChrome);
        lensBezel.position.set(sensorX, sensorY + 0.02 * S, sensorZ + 0.21 * S);
        barrelPitchPivot.add(lensBezel);
        lensBezelGeo.dispose();

        const lensGlass = makeMesh('pod_sensor_lens', new THREE.SphereGeometry(L.rLens * 0.86, 12, 10), matGlass, false);
        lensGlass.scale.set(1, 1, 0.45);
        lensGlass.position.set(sensorX, sensorY + 0.02 * S, sensorZ + 0.23 * S);
        barrelPitchPivot.add(lensGlass);

        const laserEmitter = makeMesh('pod_laser_emitter', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        laserEmitter.position.set(sensorX, sensorY - 0.068 * S, sensorZ + 0.22 * S);
        barrelPitchPivot.add(laserEmitter);

        const radarMast = makeMesh(
            'pod_radar_mast',
            makeLatheProfile([[0, 0], [0.036 * S, 0], [0.028 * S, 0.08 * S], [0, 0.08 * S]], 10),
            matFrame
        );
        radarMast.position.set(sensorX, sensorY + 0.11 * S, sensorZ - 0.04 * S);
        barrelPitchPivot.add(radarMast);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', barrelPitchPivot, [sensorX, sensorY + 0.20 * S, sensorZ - 0.04 * S], {
            role: 'radar_scanner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarBar = makeMesh('pod_radar_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rRadar * 2.1, 0.048 * S, 0.042 * S, 0.010 * S, 1, 2.5)), matRotor);
        const radarHub = makeMesh('pod_radar_hub', makeLatheProfile([[0, -0.028 * S], [0.038 * S, -0.028 * S], [0.038 * S, 0.032 * S], [0, 0.032 * S]], 10), matTrim);
        rotorPivot.add(radarBar, radarHub);

        const antennaGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.008 * S, 0.28 * S], [0, 0.29 * S]], 8);
        const antenna = makeMesh('pod_comms_antenna', antennaGeo, matChrome);
        antenna.position.set(sensorX + 0.065 * S, sensorY + 0.11 * S, sensorZ - 0.17 * S);
        antenna.rotation.x = -0.14;
        barrelPitchPivot.add(antenna);
        antennaGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.bayFrontZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0, 0.02 * S, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'], provides: 'weapon_ranged' });
    addSocket('port_b', barrelPitchPivot, [0, 0, L.bayRearZ - 0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster', 'pipe_port'] });

    addAutoCollider([basePlinth, pylonRiser, yokeBase], { name: 'col_pod_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([hullTop, hullBot, bulkhead, rearBlastPanel], { name: 'col_pod_launcher', type: 'box', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}