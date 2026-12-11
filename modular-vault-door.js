// Asset: modular_vault_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m locked modular vault bulkhead with hinged armored door, spoked locking wheel, recessed vestibule, and optional biometric keypad.
// Rig: hinge_mechanism (door_l_pivot [Y] -> wheel_pivot [Z]); 4 analytical colliders; snap_left / snap_right 2m grid sockets.

export const meta = {
    id: 'modular_vault_door',
    name: 'Modular Vault Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'rotary_lock_wheel'],
    sceneTags: ['vault', 'door', 'modular', 'bunker', 'bank', 'industrial', 'security'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bank_steel', options: ['bank_steel', 'bunker_olive', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSecurityKeypad: { type: 'boolean', group: 'structure', default: true },
        wheelSpokes: { type: 'integer', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Bank Steel Vault',
            values: { colorway: 'bank_steel', accentColor: '', wallHeight: 3.0, hasSecurityKeypad: true, wheelSpokes: 5, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bunker',
            values: { colorway: 'bunker_olive', accentColor: '', wallHeight: 2.6, hasSecurityKeypad: false, wheelSpokes: 3, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Obsidian Open',
            values: { colorway: 'obsidian_gold', accentColor: '', wallHeight: 3.4, hasSecurityKeypad: true, wheelSpokes: 6, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Security Lockdown',
            values: { colorway: 'bank_steel', accentColor: '#00E5FF', wallHeight: 3.0, hasSecurityKeypad: true, wheelSpokes: 4, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bunker Hatch Ajar',
            values: { colorway: 'bunker_olive', accentColor: '#FF9E2C', wallHeight: 3.2, hasSecurityKeypad: false, wheelSpokes: 5, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_vault_wall', 'modular_security_corridor', 'armored_loot_safe', 'laser_tripwire_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bank_steel', 'bunker_olive', 'obsidian_gold'], 'bank_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSecurityKeypad = options.hasSecurityKeypad !== undefined ? Boolean(options.hasSecurityKeypad) : true;
    const wheelSpokes = clampInt(options.wheelSpokes, 3, 6, 5);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasSecurityKeypad, wheelSpokes, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        bank_steel: {
            concrete: '#767E8A',
            trimStone: '#545B66',
            armor: '#8D9AA8',
            steel: '#B8C4D0',
            darkMetal: '#3A414A',
            brass: '#D4A24C',
            rubber: '#2C3138',
            glow: '#00E5FF'
        },
        bunker_olive: {
            concrete: '#6F7368',
            trimStone: '#50544B',
            armor: '#586650',
            steel: '#9DA7AE',
            darkMetal: '#343A36',
            brass: '#C9963E',
            rubber: '#262A27',
            glow: '#FF9E2C'
        },
        obsidian_gold: {
            concrete: '#494E59',
            trimStone: '#323640',
            armor: '#3C424F',
            steel: '#A6B2C0',
            darkMetal: '#23272F',
            brass: '#E0B152',
            rubber: '#1E2128',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bank_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.40,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.18,
        doorH: 2.04,
        doorD: 0.13,
        vestibuleD: 0.28,
        rWheel: 0.25,
        rHub: 0.082,
        rBolt: 0.022,
        rHinge: 0.036,
        rBeacon: 0.044
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const headerH = L.wallH - L.corniceH - L.doorH;
    const leafW = L.doorW - 0.08;
    const leafH = L.doorH - 0.06;
    const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrimStone = makeMat('mat_vault_trim', 'stone_mineral', {
        color: pal.trimStone, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matArmor = makeMat('mat_vault_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.40, hdrMetalness: 0.74,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matSteel = makeMat('mat_vault_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_vault_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_vault_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_vault_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_vault_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_vault_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242932';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            const x = 26 + i * 22;
            ctx.beginPath();
            ctx.moveTo(x, h - 24);
            ctx.lineTo(x + 12, h - 24);
            ctx.lineTo(x + 20, h - 42);
            ctx.lineTo(x + 8, h - 42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VAULT 04', w * 0.5, h * 0.42, w - 64);
    }, { width: 512, height: 160, roughness: 0.48, metalness: 0.12 });

    const matDialDecal = makeCanvasDecal('mat_vault_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            const len = i % 6 === 0 ? 22 : 12;
            ctx.strokeStyle = i % 6 === 0 ? '#FFFFFF' : '#9AA6B5';
            ctx.lineWidth = i % 6 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (r - 16), cy + Math.sin(ang) * (r - 16));
            ctx.lineTo(cx + Math.cos(ang) * (r - 16 - len), cy + Math.sin(ang) * (r - 16 - len));
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', cx, cy, r * 1.1);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });

    const matKeypadScreen = makeCanvasDecal('mat_vault_keypad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#101820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(openAmount > 0.05 ? 'UNLOCKED' : 'LOCKED', w * 0.5, 42, w - 36);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = '#2B3746';
                ctx.fillRect(36 + c * 66, 82 + r * 52, 48, 36);
                ctx.fillStyle = '#DCE6F2';
                ctx.font = 'bold 22px monospace';
                ctx.fillText(String(r * 3 + c + 1), 60 + c * 66, 100 + r * 52, 42);
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bank_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.concrete);
        if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trimStone);
        if (matByName.mat_vault_armor) matByName.mat_vault_armor.color.set(p.armor);
        if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
        if (matByName.mat_vault_dark_metal) matByName.mat_vault_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_rubber) matByName.mat_vault_rubber.color.set(p.rubber);
        if (matByName.mat_vault_glow) {
            matByName.mat_vault_glow.color.set(g);
            setDayEmissive(matByName.mat_vault_glow, g, 0.35);
            setNightEmissive(matByName.mat_vault_glow, g, 1.55);
        }
        if (matByName.mat_vault_keypad_ui) {
            setDayEmissive(matByName.mat_vault_keypad_ui, g, 0.30);
            setNightEmissive(matByName.mat_vault_keypad_ui, g, 0.95);
        }
    });

    // ---- 1. Primary 2.000m Locked Bulkhead Frame (Flush X = ±1.000m) ----
    const pierGeo = makeRoundedBox(sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.048, 0.012, 1, sm);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.10, L.wallD + 0.064, 0.012, 2, sm));
    const ribGeo = makeRoundedBox(0.068, L.wallH - L.corniceH - L.dadoH - 0.16, 0.044, 0.008, 1, sm);
    const rearRibGeo = makeRoundedBox(0.09, L.wallH - L.corniceH - 0.16, 0.056, 0.010, 1, sm);

    let pierL = null;
    let pierR = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`vault_pier_${tag}`, pierGeo, matConcrete));
        pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
        animGroup.add(pier);
        if (sgn > 0) pierL = pier; else pierR = pier;

        const dado = makeMesh(`vault_dado_${tag}`, dadoGeo, matTrimStone);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = markNamedPart(makeMesh(`vault_jamb_${tag}`, jambGeo, matDarkMetal));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(jamb);

        const frontRib = makeMesh(`vault_front_rib_${tag}`, ribGeo, matTrimStone);
        frontRib.position.set(sgn * 0.86, L.dadoH + (L.wallH - L.corniceH - L.dadoH) * 0.5, L.wallD * 0.5 + 0.016);
        animGroup.add(frontRib);

        const rearRib = makeMesh(`vault_rear_rib_${tag}`, rearRibGeo, matTrimStone);
        rearRib.position.set(sgn * 0.80, (L.wallH - L.corniceH) * 0.5, -L.wallD * 0.5 - 0.022);
        animGroup.add(rearRib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    ribGeo.dispose();
    rearRibGeo.dispose();

    const headerMesh = markNamedPart(makeMesh(
        'vault_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matConcrete
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh(
        'vault_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.24, 0.16, L.wallD + 0.072, 0.014, 2, sm)),
        matDarkMetal
    ));
    lintelBeam.position.set(0, L.doorH + 0.08, 0);
    animGroup.add(lintelBeam);

    const headerPlaque = makeMesh(
        'vault_header_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74, 0.22, 0.032, 0.008, 1, sm)),
        matArmor
    );
    headerPlaque.position.set(0, L.doorH + 0.16 + Math.min(0.18, (headerH - 0.16) * 0.5), L.wallD * 0.5 + 0.012);
    animGroup.add(headerPlaque);
    mountSurfaceDecal('vault_id_decal', headerPlaque, matStencilDecal, [0.68, 0.19], { face: '+z', surfaceOffset: 0.0045 });

    const cornice = markNamedPart(makeMesh(
        'vault_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matTrimStone
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corniceCapStrip = makeMesh(
        'vault_cornice_cap_strip',
        makeRoundedBox(L.wallW - 0.024, 0.044, L.wallD + 0.02, 0.008, 1, sm),
        matDarkMetal
    );
    corniceCapStrip.position.set(0, L.wallH + 0.014, 0);
    animGroup.add(corniceCapStrip);

    // ---- 2. Recessed Vault Vestibule & Rear Bulkhead Detail ----
    const vestibule = markNamedPart(makeMesh(
        'vault_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.012, L.vestibuleD, 0.068, 0.22, 0.010),
        matDarkMetal
    ));
    vestibule.position.set(0, L.doorH * 0.5, -0.05);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const thresholdPlate = makeMesh(
        'vault_threshold_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02, 0.044, L.wallD + 0.06, 0.008, 1, sm)),
        matSteel
    );
    thresholdPlate.position.set(0, 0.022, 0.01);
    animGroup.add(thresholdPlate);

    const rearHeaderPanel = makeMesh(
        'vault_rear_maintenance_panel',
        makeRecessedPanel(0.86, Math.max(0.26, headerH - 0.12), 0.046, 0.045, 0.024, 0.008, { face: '-z' }),
        matArmor
    );
    rearHeaderPanel.position.set(0, L.doorH + headerH * 0.5, -L.wallD * 0.5 - 0.014);
    animGroup.add(rearHeaderPanel);

    const pipeGeo = new THREE.CylinderGeometry(0.024, 0.024, L.wallW - 0.04, 8);
    pipeGeo.rotateZ(Math.PI * 0.5);
    const rearConduit = makeMesh('vault_rear_conduit', pipeGeo, matBrass);
    rearConduit.position.set(0, L.wallH - L.corniceH - 0.08, -L.wallD * 0.5 - 0.036);
    animGroup.add(rearConduit);
    pipeGeo.dispose();

    // ---- 3. Hinged Armored Vault Door + Rotary Locking Wheel ----
    const hingeX = -L.doorW * 0.5 + 0.04;
    const hingeZ = L.wallD * 0.5 - 0.02;

    const hingeKnuckleGeo = makeLatheProfile([
        [0, -0.07], [L.rHinge * 0.85, -0.07], [L.rHinge, -0.055],
        [L.rHinge, 0.055], [L.rHinge * 0.85, 0.07], [0, 0.07]
    ], 12);
    for (const [hi, hy] of [[1, 0.44], [2, 1.58]]) {
        const knuckle = makeMesh(`vault_hinge_knuckle_${hi}`, hingeKnuckleGeo, matBrass);
        knuckle.position.set(hingeX - 0.02, hy, hingeZ + 0.025);
        animGroup.add(knuckle);
    }
    hingeKnuckleGeo.dispose();

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorLeaf = markNamedPart(makeMesh(
        'vault_door_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.doorD, 0.018, 2, sm)),
        matArmor
    ));
    doorLeaf.position.set(leafW * 0.5, L.doorH * 0.5, 0);
    doorOff.add(doorLeaf);

    const gasketFrame = makeMesh(
        'vault_door_gasket',
        makeRoundedBox(leafW + 0.024, leafH + 0.024, 0.036, 0.012, 1, sm),
        matRubber
    );
    gasketFrame.position.set(leafW * 0.5, L.doorH * 0.5, -L.doorD * 0.5 + 0.008);
    doorOff.add(gasketFrame);

    const frontBevelFrame = makeMesh(
        'vault_door_front_recess',
        makeRecessedPanel(leafW - 0.14, leafH - 0.16, 0.036, 0.055, 0.020, 0.008),
        matDarkMetal
    );
    frontBevelFrame.position.set(leafW * 0.5, L.doorH * 0.5, L.doorD * 0.5 + 0.006);
    doorOff.add(frontBevelFrame);

    const doorCenterPlate = makeMesh(
        'vault_door_center_plate',
        bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.36, -0.46], [0.36, -0.46], [0.44, -0.34], [0.44, 0.34],
            [0.36, 0.46], [-0.36, 0.46], [-0.44, 0.34], [-0.44, -0.34]
        ], 0.042, 0.010, { axis: 'z', cornerRadius: 0.02 })),
        matSteel
    );
    doorCenterPlate.position.set(leafW * 0.5, L.doorH * 0.5, L.doorD * 0.5 + 0.022);
    doorOff.add(doorCenterPlate);

    const hingeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.082, 0.054, 0.010, 1, sm));
    for (const [ai, ay] of [[1, 0.44], [2, 1.58]]) {
        const arm = makeMesh(`vault_hinge_arm_${ai}`, hingeArmGeo, matDarkMetal);
        arm.position.set(0.09, ay, L.doorD * 0.5 + 0.012);
        doorOff.add(arm);
    }
    hingeArmGeo.dispose();

    // Heavy Rivets along Door Perimeter
    const rivetGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.012], [0.011, 0.020], [0, 0.020]], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [ri, rx, ry] of [
        [1, 0.11, 0.18], [2, leafW - 0.11, 0.18],
        [3, 0.11, leafH - 0.12], [4, leafW - 0.11, leafH - 0.12],
        [5, 0.11, L.doorH * 0.5], [6, leafW - 0.11, L.doorH * 0.5]
    ]) {
        const riv = makeMesh(`vault_door_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(rx, ry, L.doorD * 0.5 + 0.016);
        doorOff.add(riv);
    }
    rivetGeo.dispose();

    // Retractable Edge Locking Bolts (scaled by wheelSpokes & openAmount)
    const boltRetract = openAmount * 0.045;
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.095], [L.rBolt * 0.72, 0.11], [0, 0.11]
    ], 10);
    boltGeo.rotateZ(-Math.PI * 0.5);
    const boltSpan = Math.min(1.26, leafH - 0.46);
    for (let bi = 0; bi < wheelSpokes; bi++) {
        const frac = wheelSpokes === 1 ? 0.5 : bi / (wheelSpokes - 1);
        const by = L.doorH * 0.5 - boltSpan * 0.5 + frac * boltSpan;
        const bolt = makeMesh(`vault_lock_bolt_${bi + 1}`, boltGeo, matSteel);
        bolt.position.set(leafW - 0.025 - boltRetract, by, 0);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    // Rotary Vault Wheel Pivot & Spoked Handwheel
    const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', doorOff, [leafW * 0.5, L.doorH * 0.5, L.doorD * 0.5 + 0.075], {
        role: 'vault_wheel',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(wheelPivot, 'wheel_spin_offset', { rot: [0, 0, openAmount * Math.PI * 0.75] });

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.026, 10, 24);
    const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', wheelRimGeo, matBrass));
    wheelRim.position.set(0, 0, 0.032);
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.036], [L.rHub * 1.15, -0.036], [L.rHub, 0.010],
        [L.rHub * 0.92, 0.056], [L.rHub * 0.80, 0.064], [0, 0.064]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matDarkMetal));
    wheelOff.add(wheelHub);
    hubGeo.dispose();

    mountSurfaceDecal('vault_dial_face', wheelHub, matDialDecal, [L.rHub * 1.48, L.rHub * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const spokeGeo = makeLatheProfile([
        [0, 0], [0.019, 0], [0.015, L.rWheel + 0.055], [0.024, L.rWheel + 0.075], [0.018, L.rWheel + 0.095], [0, L.rWheel + 0.095]
    ], 10);
    for (let si = 0; si < wheelSpokes; si++) {
        const ang = (si / wheelSpokes) * Math.PI * 2;
        const spoke = makeMesh(`vault_wheel_spoke_${si + 1}`, spokeGeo, matSteel);
        spoke.position.set(0, 0, 0.032);
        spoke.rotation.z = ang;
        wheelOff.add(spoke);
    }
    spokeGeo.dispose();

    // ---- 4. Optional Security Keypad, Status Beacon & Armored Conduit ----
    if (hasSecurityKeypad) {
        const keypadBody = markNamedPart(makeMesh(
            'vault_keypad_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.28, 0.072, 0.012, 2, sm)),
            matDarkMetal
        ));
        keypadBody.position.set(0.79, 1.32, L.wallD * 0.5 + 0.032);
        animGroup.add(keypadBody);

        mountSurfaceDecal('vault_keypad_screen', keypadBody, matKeypadScreen, [0.16, 0.22], {
            face: '+z', surfaceOffset: 0.0045
        });

        const keypadHood = makeMesh(
            'vault_keypad_hood',
            makeRoundedBox(0.22, 0.032, 0.095, 0.008, 1, sm),
            matBrass
        );
        keypadHood.position.set(0.79, 1.47, L.wallD * 0.5 + 0.044);
        animGroup.add(keypadHood);

        const beaconBase = makeMesh(
            'vault_beacon_base',
            makeRoundedBox(0.14, 0.068, 0.11, 0.010, 1, sm),
            matDarkMetal
        );
        beaconBase.position.set(0.79, 1.88, L.wallD * 0.5 + 0.045);
        animGroup.add(beaconBase);

        const beaconCoreGeo = makeLatheProfile([
            [0, 0], [L.rBeacon * 0.72, 0], [L.rBeacon * 0.72, 0.056], [L.rBeacon * 0.42, 0.082], [0, 0.086]
        ], 12);
        const beaconCore = makeMesh('vault_beacon_core', beaconCoreGeo, matGlow, false);
        beaconCore.position.set(0.79, 1.91, L.wallD * 0.5 + 0.055);
        animGroup.add(beaconCore);
        beaconCoreGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([
            [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.068], [L.rBeacon * 0.72, 0.104], [0, 0.112]
        ], 14);
        const beaconDome = makeMesh('vault_beacon_dome', beaconDomeGeo, matGlass, false);
        beaconDome.position.set(0.79, 1.91, L.wallD * 0.5 + 0.055);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();

        const conduitGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.44, 8);
        const frontConduit = makeMesh('vault_keypad_conduit', conduitGeo, matBrass);
        frontConduit.position.set(0.79, 1.66, L.wallD * 0.5 + 0.028);
        animGroup.add(frontConduit);
        conduitGeo.dispose();
    } else {
        const patchPlate = makeMesh(
            'vault_blank_plate',
            makeRoundedBox(0.18, 0.24, 0.026, 0.008, 1, sm),
            matDarkMetal
        );
        patchPlate.position.set(0.79, 1.32, L.wallD * 0.5 + 0.010);
        animGroup.add(patchPlate);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, 0.06, -0.04], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH - 0.10, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    if (pierL) addAutoCollider(pierL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (pierR) addAutoCollider(pierR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_vault_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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