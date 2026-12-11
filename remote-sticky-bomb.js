// Asset: remote_sticky_bomb | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'remote_sticky_bomb',
    name: 'Remote Sticky Bomb',
    pack: 'gameplay_trigger',
    archetype: 'interactive_prop',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'kinetic_trap_trigger', 'remote_detonation', 'customizable_colorway'],
    sceneTags: ['trigger', 'bomb', 'sticky', 'remote', 'tactical', 'gadget', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        interior_socket: 'Inside top detonator bay for status VFX or arming module',
        top_stack: 'Outer face of protective flip-cover for attaching small markers or status beacons'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'tactical_olive',
            options: ['tactical_olive', 'hazard_yellow', 'cyber_stealth']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        casingWidth: {
            type: 'number',
            group: 'proportion',
            default: 0.44,
            min: 0.36,
            max: 0.56,
            step: 0.04
        },
        cellCount: {
            type: 'number',
            group: 'structure',
            default: 2,
            min: 2,
            max: 4,
            step: 2
        },
        hasAntenna: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.35,
            min: 0.0,
            max: 1.0,
            step: 0.05
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        }
    },
    presets: {
        default_hero: {
            label: 'Tactical Sticky Charge',
            values: { colorway: 'tactical_olive', accentColor: '', casingWidth: 0.44, cellCount: 2, hasAntenna: true, openAmount: 0.35, nightMode: false }
        },
        compact_min: {
            label: 'Compact Stealth Puck',
            values: { colorway: 'cyber_stealth', accentColor: '', casingWidth: 0.36, cellCount: 2, hasAntenna: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Quad-Cell Breach',
            values: { colorway: 'hazard_yellow', accentColor: '', casingWidth: 0.56, cellCount: 4, hasAntenna: true, openAmount: 0.85, nightMode: false }
        },
        night_or_state: {
            label: 'Armed Night Beacon',
            values: { colorway: 'cyber_stealth', accentColor: '#FF3B6B', casingWidth: 0.48, cellCount: 4, hasAntenna: true, openAmount: 0.65, nightMode: true }
        },
        alt_silhouette: {
            label: 'Low-Profile Demo Pack',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', casingWidth: 0.52, cellCount: 4, hasAntenna: false, openAmount: 0.20, nightMode: false }
        }
    },
    relatedAssets: [
        'handheld_remote_detonator',
        'proximity_tripwire_mine',
        'tactical_ammo_supply_crate',
        'portable_emp_jammer'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_yellow', 'cyber_stealth'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const casingWidth = clamp(options.casingWidth, 0.36, 0.56, 0.44);
    const cellCount = clampInt(options.cellCount, 2, 4, 2);
    const hasAntenna = options.hasAntenna !== undefined ? Boolean(options.hasAntenna) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, casingWidth, cellCount, hasAntenna, openAmount, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { casing: '#4B5D45', cell: '#6E4726', rubber: '#2B3038', steel: '#8E99A8', brass: '#D4A24C', glow: '#FF3B6B' },
        hazard_yellow:  { casing: '#E5A924', cell: '#454C56', rubber: '#262A31', steel: '#B0BCC8', brass: '#D4A24C', glow: '#FF5E2B' },
        cyber_stealth:  { casing: '#343C4A', cell: '#2A4E68', rubber: '#1F242B', steel: '#9AA7B8', brass: '#C99B49', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = casingWidth / 0.44;
    const padH = 0.044 * S;
    const rPad = casingWidth * 0.56;
    const bodyW = casingWidth;
    const bodyH = 0.145 * S;
    const bodyD = 0.34 * S;
    const bodyCenterY = padH + bodyH * 0.5 - 0.008 * S;
    const bodyTopY = padH + bodyH - 0.008 * S;
    const bayW = bodyW * 0.56;
    const bayH = 0.046 * S;
    const bayD = bodyD * 0.62;
    const bayRecess = 0.022 * S;
    const bayCenterZ = 0.015 * S;
    const bayCenterY = bodyTopY + bayH * 0.5 - 0.006 * S;
    const bayTopY = bodyTopY + bayH - 0.006 * S;
    const bayFloorY = bayTopY - bayRecess;
    const bayRearZ = bayCenterZ - bayD * 0.5;
    const rCell = 0.036 * S;
    const rDome = 0.036 * S;
    const rAnt = 0.014 * S;
    const rBolt = 0.010 * S;
    const lidThick = 0.016 * S;

    const L = strictLayout({
        S, padH, rPad, bodyW, bodyH, bodyD, bodyCenterY, bodyTopY,
        bayW, bayH, bayD, bayRecess, bayCenterZ, bayCenterY, bayTopY, bayFloorY, bayRearZ,
        rCell, rDome, rAnt, rBolt, lidThick, cellCount, hasAntenna: hasAntenna ? 1 : 0
    });

    const matCasing = makeMat('mat_bomb_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.48, metalness: 0.08,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCell = makeMat('mat_bomb_cell', 'cloth_accent', {
        color: pal.cell, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_bomb_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_bomb_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_bomb_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_bomb_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bomb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bomb_casing) matByName.mat_bomb_casing.color.set(p.casing);
        if (matByName.mat_bomb_cell) matByName.mat_bomb_cell.color.set(p.cell);
        if (matByName.mat_bomb_rubber) matByName.mat_bomb_rubber.color.set(p.rubber);
        if (matByName.mat_bomb_steel) matByName.mat_bomb_steel.color.set(p.steel);
        if (matByName.mat_bomb_brass) matByName.mat_bomb_brass.color.set(p.brass);
        if (matByName.mat_bomb_glow) {
            matByName.mat_bomb_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bomb_glow, gHex, 0.32);
            setNightEmissive(matByName.mat_bomb_glow, gHex, 1.55);
        }
    });

    // 1. Adhesive Magnetic/Suction Base Skirt + 4 Perimeter Magnetic Clamps
    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad * 0.92, 0], [L.rPad, 0.010 * S],
        [L.rPad * 0.96, L.padH * 0.55], [L.rPad * 0.80, L.padH], [0, L.padH]
    ], 16, [1.0, 1.0, 0.84]);
    const basePad = markNamedPart(makeMesh('sticky_base_pad', padGeo, matRubber));
    animGroup.add(basePad);
    padGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, 0], [0.036 * S, 0], [0.028 * S, 0.056 * S], [-0.028 * S, 0.056 * S]
    ], 0.038 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(ang) * L.rPad * 0.84;
        const cz = Math.sin(ang) * L.rPad * 0.70;
        const clampMesh = makeMesh(`sticky_clamp_${i + 1}`, clampGeo, matSteel);
        clampMesh.position.set(cx, 0.006 * S, cz);
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);

        const clampBolt = makeMesh(`sticky_clamp_bolt_${i + 1}`, boltGeo, matBrass);
        clampBolt.position.set(cx * 0.96, 0.064 * S, cz * 0.96);
        animGroup.add(clampBolt);
    }
    clampGeo.dispose();

    // 2. Main Armored Satchel Casing + Side Bumper Guards
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 2, 2.35, 0.92));
    const bodyMesh = markNamedPart(makeMesh('bomb_casing_body', bodyGeo, matCasing));
    bodyMesh.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.bodyD * 0.42, -L.bodyH * 0.34], [L.bodyD * 0.42, -L.bodyH * 0.34],
        [L.bodyD * 0.34, L.bodyH * 0.34], [-L.bodyD * 0.34, L.bodyH * 0.34]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const bumper = makeMesh(`bomb_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
        bumper.position.set(sgn * (L.bodyW * 0.5 - 0.004 * S), L.bodyCenterY, 0);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // 3. Top Recessed Detonator Bay + Digital Arming Display + Corner Bolts
    const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.022 * S, L.bayRecess, 0.006 * S, { upAxis: '+y' });
    const bayMesh = markNamedPart(makeMesh('bomb_top_bay', bayGeo, matSteel));
    bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const topBolt = makeMesh(`bomb_top_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            topBolt.position.set(sx * (L.bodyW * 0.39), L.bodyTopY + 0.004 * S, sz * (L.bodyD * 0.37));
            animGroup.add(topBolt);
        }
    }
    boltGeo.dispose();

    const matLcd = makeCanvasDecal('mat_bomb_lcd', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A3A4E';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FF3B6B';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARMED', w * 0.5, h * 0.42, w - 44);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('00:05', w * 0.5, h * 0.80, w - 44);
    }, {
        width: 256, height: 192, roughness: 0.16, metalness: 0.10, transparent: false,
        emissive: '#335566', emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: '#335566', dayEmissiveIntensity: 0.25,
        nightEmissive: '#335566', nightEmissiveIntensity: 0.95
    });
    const lcdPlinthGeo = makeRoundedBox(L.bayW * 0.46, 0.010 * S, L.bayD * 0.62, 0.003 * S, 1, 2.5);
    const lcdPlinth = markNamedPart(makeMesh('bomb_lcd_plinth', lcdPlinthGeo, matRubber));
    lcdPlinth.position.set(-L.bayW * 0.16, L.bayFloorY + 0.004 * S, L.bayCenterZ);
    animGroup.add(lcdPlinth);
    lcdPlinthGeo.dispose();

    mountSurfaceDecal('bomb_lcd_screen', lcdPlinth, matLcd, [L.bayW * 0.40, L.bayD * 0.52], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Core Status Beacon (core_pivot) inside Top Bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.bayW * 0.20, L.bayFloorY + 0.012 * S, L.bayCenterZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rDome * 1.18, -0.008 * S], [L.rDome * 1.14, 0.008 * S],
        [L.rDome * 0.92, 0.012 * S], [0, 0.012 * S]
    ], 14);
    corePivot.add(makeMesh('bomb_beacon_bezel', bezelGeo, matBrass));
    bezelGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome * 0.52, 0)));
    const coreCrystal = markNamedPart(makeMesh('bomb_beacon_core', coreCrystalGeo, matGlow, false));
    coreCrystal.position.set(0, 0.016 * S, 0);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rDome * 0.78, 0.005 * S, 6, 16);
    const coreRing = makeMesh('bomb_beacon_ring', coreRingGeo, matGlow, false);
    coreRing.rotation.x = Math.PI * 0.5;
    coreRing.position.set(0, 0.012 * S, 0);
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0.004 * S], [L.rDome, 0.004 * S], [L.rDome * 0.96, 0.022 * S],
        [L.rDome * 0.72, 0.038 * S], [L.rDome * 0.34, 0.046 * S], [0, 0.048 * S]
    ], 14);
    const beaconDome = markNamedPart(makeMesh('bomb_beacon_dome', domeGeo, matGlass, false));
    corePivot.add(beaconDome);
    domeGeo.dispose();

    // 5. Hinged Protective Flip-Cover (lid_pivot -> lid_open_offset)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bayTopY, L.bayRearZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

    const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.032 * S, 8);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const kn = makeMesh(`bomb_lid_hinge_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
        kn.position.set(sgn * (L.bayW * 0.30), 0, 0);
        lidOffset.add(kn);
    }
    knuckleGeo.dispose();

    const lidFrameGeo = makeRecessedPanel(L.bayW + 0.012 * S, L.lidThick, L.bayD + 0.012 * S, 0.022 * S, L.lidThick * 0.55, 0.004 * S, { upAxis: '+y' });
    const lidFrame = markNamedPart(makeMesh('bomb_lid_frame', lidFrameGeo, matSteel));
    lidFrame.position.set(0, L.lidThick * 0.5, L.bayD * 0.5);
    lidOffset.add(lidFrame);
    lidFrameGeo.dispose();

    const lidWindowGeo = makeRoundedBox(L.bayW - 0.036 * S, 0.006 * S, L.bayD - 0.036 * S, 0.002 * S, 1, 2.4);
    const lidWindow = makeMesh('bomb_lid_glass', lidWindowGeo, matGlass, false);
    lidWindow.position.set(0, L.lidThick * 0.52, L.bayD * 0.5);
    lidOffset.add(lidWindow);
    lidWindowGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const lidLatch = makeMesh('bomb_lid_latch', latchGeo, matBrass);
    lidLatch.position.set(0, 0.002 * S, L.bayD + 0.008 * S);
    lidOffset.add(lidLatch);
    latchGeo.dispose();

    // 6. Side Auxiliary Charge Cells (cellCount: 2 or 4) + Straps + Jumper Cables
    const cellLen = L.cellCount === 4 ? L.bodyD * 0.38 : L.bodyD * 0.62;
    const cellGeo = makeLatheProfile([
        [0, -cellLen * 0.5], [L.rCell * 0.85, -cellLen * 0.5], [L.rCell, -cellLen * 0.42],
        [L.rCell, cellLen * 0.42], [L.rCell * 0.85, cellLen * 0.5], [0, cellLen * 0.5]
    ], 12);
    cellGeo.rotateX(Math.PI * 0.5);
    const cellCapGeo = makeLatheProfile([
        [0, 0], [L.rCell * 1.06, 0], [L.rCell * 1.06, 0.016 * S], [L.rCell * 0.78, 0.022 * S], [0, 0.022 * S]
    ], 12);
    cellCapGeo.rotateX(Math.PI * 0.5);

    const zSlots = L.cellCount === 4 ? [-L.bodyD * 0.24, L.bodyD * 0.24] : [0];
    let cellIdx = 0;
    for (const sgn of [-1, 1]) {
        for (const zOff of zSlots) {
            cellIdx += 1;
            const cx = sgn * (L.bodyW * 0.5 + L.rCell * 0.70);
            const cy = L.bodyCenterY + 0.004 * S;
            const cellMesh = markNamedPart(makeMesh(`bomb_cell_${cellIdx}`, cellGeo, matCell));
            cellMesh.position.set(cx, cy, zOff);
            animGroup.add(cellMesh);

            const capF = makeMesh(`bomb_cell_cap_${cellIdx}`, cellCapGeo, matBrass);
            capF.position.set(cx, cy, zOff + cellLen * 0.46);
            animGroup.add(capF);

            const wirePts = [
                [cx - sgn * L.rCell * 0.35, cy + L.rCell * 0.75, zOff],
                [cx - sgn * L.rCell * 0.85, L.bodyTopY + 0.022 * S, zOff * 0.75],
                [sgn * (L.bayW * 0.48), L.bodyTopY + 0.006 * S, zOff * 0.55]
            ];
            const wireGeo = makeTaperedTube(wirePts, 0.007 * S, 10, 6);
            animGroup.add(makeMesh(`bomb_cell_wire_${cellIdx}`, wireGeo, matRubber));
            wireGeo.dispose();
        }
    }
    cellGeo.dispose();
    cellCapGeo.dispose();

    // 7. Front (+Z) Hazard Stencil + Asymmetric Right Pull-Ring + Rear (-Z) Battery Hatch & Cables
    const matHazard = makeCanvasDecal('mat_bomb_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2B83B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E232A';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 12, h);
            ctx2d.lineTo(i * 44 - 34, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('C-04', w * 0.5, h * 0.62, w * 0.48);
    }, { width: 256, height: 96, roughness: 0.36, metalness: 0.15 });
    mountSurfaceDecal('bomb_front_hazard_decal', bodyMesh, matHazard, [L.bodyW * 0.54, L.bodyH * 0.46], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ringBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.036 * S, 0.032 * S, 0.006 * S, 1, 2.5));
    const ringBracket = makeMesh('bomb_pull_bracket', ringBracketGeo, matSteel);
    ringBracket.position.set(-L.bodyW * 0.34, L.bodyCenterY + 0.010 * S, L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(ringBracket);
    ringBracketGeo.dispose();

    const pullRingGeo = new THREE.TorusGeometry(0.028 * S, 0.006 * S, 8, 16);
    const pullRing = markNamedPart(makeMesh('bomb_arming_ring', pullRingGeo, matBrass));
    pullRing.rotation.x = Math.PI * 0.32;
    pullRing.position.set(-L.bodyW * 0.34, L.bodyCenterY - 0.008 * S, L.bodyD * 0.5 + 0.024 * S);
    animGroup.add(pullRing);
    pullRingGeo.dispose();

    const rearHatchGeo = makeRecessedPanel(L.bodyW * 0.48, L.bodyH * 0.56, 0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
    const rearHatch = markNamedPart(makeMesh('bomb_rear_hatch', rearHatchGeo, matSteel));
    rearHatch.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(rearHatch);
    rearHatchGeo.dispose();

    const matRearSpec = makeCanvasDecal('mat_bomb_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA7B8';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF-940MHz', w * 0.5, h * 0.45, w - 20);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('MAG-LOCK OK', w * 0.5, h * 0.78, w - 20);
    }, { width: 192, height: 96, roughness: 0.34, metalness: 0.20 });
    mountSurfaceDecal('bomb_rear_spec_decal', rearHatch, matRearSpec, [L.bodyW * 0.34, L.bodyH * 0.34], {
        face: '-z', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.010 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const rearCableGeo = makeTaperedTube([
            [sgn * (L.bodyW * 0.16), L.bodyCenterY + 0.012 * S, -L.bodyD * 0.48],
            [sgn * (L.bodyW * 0.24), L.bodyTopY + 0.016 * S, -L.bodyD * 0.42],
            [sgn * (L.bayW * 0.22), L.bayTopY - 0.012 * S, L.bayRearZ - 0.004 * S]
        ], 0.007 * S, 10, 6);
        animGroup.add(makeMesh(`bomb_rear_cable_${sgn > 0 ? 'l' : 'r'}`, rearCableGeo, matRubber));
        rearCableGeo.dispose();
    }

    // 8. Optional Asymmetric Foldable Remote Receiver Antenna (antenna_pivot)
    if (hasAntenna) {
        const antBaseGeo = makeLatheProfile([
            [0, 0], [L.rAnt * 1.45, 0], [L.rAnt * 1.35, 0.022 * S], [L.rAnt, 0.032 * S], [0, 0.032 * S]
        ], 10);
        const antBase = makeMesh('bomb_antenna_collar', antBaseGeo, matBrass);
        antBase.position.set(L.bodyW * 0.40, L.bodyTopY - 0.008 * S, -L.bodyD * 0.32);
        animGroup.add(antBase);
        antBaseGeo.dispose();

        const antPivot = markNamedPart(mountPivotAtLocal('antenna_pivot', animGroup, [L.bodyW * 0.40, L.bodyTopY + 0.020 * S, -L.bodyD * 0.32], {
            role: 'antenna_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-85, 0] }, defaultOpenRatio: 0.15
        }));
        const antOffset = makeOffsetGroup(antPivot, 'antenna_tilt_offset', { rot: [-0.14, 0, 0.06] });

        const mastGeo = makeTaperedTube([
            [0, -0.006 * S, 0], [0, 0.095 * S, 0], [0, 0.195 * S, 0]
        ], [L.rAnt * 0.72, L.rAnt * 0.50, L.rAnt * 0.34], 10, 8);
        antOffset.add(markNamedPart(makeMesh('bomb_antenna_mast', mastGeo, matSteel)));
        mastGeo.dispose();

        const coilPts = [];
        for (let k = 0; k <= 18; k++) {
            const t = k / 18;
            const a = t * Math.PI * 6;
            coilPts.push([Math.cos(a) * L.rAnt * 0.92, 0.014 * S + t * 0.055 * S, Math.sin(a) * L.rAnt * 0.92]);
        }
        const coilGeo = makeTaperedTube(coilPts, 0.0045 * S, 18, 6);
        antOffset.add(makeMesh('bomb_antenna_coil', coilGeo, matBrass));
        coilGeo.dispose();

        const tipGeo = new THREE.SphereGeometry(L.rAnt * 0.85, 10, 8);
        const antTip = markNamedPart(makeMesh('bomb_antenna_tip', tipGeo, matGlow, false));
        antTip.position.set(0, 0.200 * S, 0);
        antOffset.add(antTip);
        tipGeo.dispose();
    }

    addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.012 * S, L.bayCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'vfx_status']
    });
    addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.bayD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, {
        name: 'col_sticky_bomb_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}