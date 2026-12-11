// Asset: automated_mortar_turret | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Hierarchy: animGroup -> turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + dual elevation pistons

export const meta = {
    id: 'automated_mortar_turret',
    name: 'Automated Mortar Turret',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'recoil_barrel', 'night_beacon'],
    sceneTags: ['turret', 'mortar', 'defense', 'artillery', 'automated', 'tower_defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_bastion', options: ['olive_bastion', 'arctic_vanguard', 'desert_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.55, step: 0.15 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoDrum: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Bastion Mortar', values: { colorway: 'olive_bastion', accentColor: '', barrelLength: 1.25, hasBlastShield: true, hasAmmoDrum: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Sentry Mortar', values: { colorway: 'arctic_vanguard', accentColor: '', barrelLength: 0.95, hasBlastShield: false, hasAmmoDrum: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Mortar', values: { colorway: 'desert_siege', accentColor: '', barrelLength: 1.55, hasBlastShield: true, hasAmmoDrum: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch Mortar', values: { colorway: 'olive_bastion', accentColor: '#00E5FF', barrelLength: 1.25, hasBlastShield: true, hasAmmoDrum: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autoloader Arctic Unit', values: { colorway: 'arctic_vanguard', accentColor: '#FF9E2C', barrelLength: 1.40, hasBlastShield: false, hasAmmoDrum: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['automated_gatling_sentry', 'fortified_ammo_bunker', 'radar_targeting_tower', 'mortar_shell_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_bastion', 'arctic_vanguard', 'desert_siege'], 'olive_bastion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.95, 1.55, 1.25);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasAmmoDrum = options.hasAmmoDrum !== undefined ? Boolean(options.hasAmmoDrum) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasBlastShield, hasAmmoDrum, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_bastion: { armor: '#4E6346', trim: '#D4A24C', concrete: '#727A84', darkSteel: '#343B44', glow: '#FF9E2C' },
        arctic_vanguard: { armor: '#C8D4E0', trim: '#3B78B8', concrete: '#7E8894', darkSteel: '#3A424E', glow: '#00E5FF' },
        desert_siege: { armor: '#C4A26B', trim: '#B85A34', concrete: '#8A8174', darkSteel: '#3D3A36', glow: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_bastion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.12 * S,
        plinthH: 0.24 * S,
        pedestalW: 1.06 * S,
        pedestalH: 0.66 * S,
        pedestalTopY: 0.88 * S,
        rSlew: 0.56 * S,
        yawPivotY: 0.96 * S,
        deckH: 0.18 * S,
        trunnionHalfW: 0.32 * S,
        trunnionLocalY: 0.44 * S,
        trunnionLocalZ: -0.02 * S,
        pitchRestRad: -0.74,
        barrelLen: barrelLength * S,
        rBarrelBase: 0.165 * S,
        rBarrelTip: 0.135 * S,
        recoilStroke: 0.18 * S,
        bustleW: 0.78 * S,
        bustleH: 0.42 * S,
        bustleD: 0.48 * S,
        bustleY: 0.34 * S,
        bustleZ: -0.44 * S,
        turretTopY: 0.56 * S,
        pistonX: 0.22 * S,
        pistonBaseY: 0.14 * S,
        pistonBaseZ: 0.34 * S,
        rDrum: 0.24 * S,
        rShell: 0.052 * S,
        rBeacon: 0.058 * S,
        rLens: 0.072 * S,
        hasBlastShield,
        hasAmmoDrum
    });

    const matConcrete = makeMat('mat_turret_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_turret_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_turret_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matDarkSteel = makeMat('mat_turret_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrightSteel = makeMat('mat_turret_bright_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_turret_slew_gear', 'metal_hardware', {
        color: '#8E99A6', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_turret_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLens = makeMat('mat_turret_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.66, depthWrite: false
    });
    const matGlow = makeMat('mat_turret_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_bastion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_turret_armor) matByName.mat_turret_armor.color.set(p.armor);
        if (matByName.mat_turret_trim) matByName.mat_turret_trim.color.set(p.trim);
        if (matByName.mat_turret_concrete) matByName.mat_turret_concrete.color.set(p.concrete);
        if (matByName.mat_turret_dark_steel) matByName.mat_turret_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_turret_glow) {
            matByName.mat_turret_glow.color.set(g);
            setDayEmissive(matByName.mat_turret_glow, g, 0.28);
            setNightEmissive(matByName.mat_turret_glow, g, 1.55);
        }
    });

    // --- 1. Static Octagonal Reinforced Base & Low-Profile Ancillaries (all < yawPivotY - 0.08*S) ---
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI * 2 / 8);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH - 0.04 * S, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('mortar_plinth_base', plinthGeo, matConcrete));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthCollarGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.72, 0], [L.rPlinth * 0.72, 0.05 * S], [L.rPlinth * 0.64, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const plinthCollar = makeMesh('mortar_plinth_collar', plinthCollarGeo, matDarkSteel);
    plinthCollar.position.set(0, L.plinthH - 0.01 * S, 0);
    animGroup.add(plinthCollar);
    plinthCollarGeo.dispose();

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.44 * S, 0.03 * S, 2, 2.45));
    const padGeo = makeRoundedBox(0.30 * S, 0.07 * S, 0.34 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.065 * S, 0.045 * S, 0.065 * S, 0.012 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const cx = Math.cos(ang), sz = Math.sin(ang);
        const leg = makeMesh(`mortar_outrigger_${i + 1}`, legGeo, matDarkSteel);
        leg.position.set(cx * 0.86 * S, 0.20 * S, sz * 0.86 * S);
        leg.rotation.y = Math.atan2(cx, sz);
        leg.rotateX(0.22);
        const pad = makeMesh(`mortar_foot_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(cx * 1.02 * S, 0.035 * S, sz * 1.02 * S);
        pad.rotation.y = Math.atan2(cx, sz);
        const bolt = makeMesh(`mortar_anchor_bolt_${i + 1}`, boltGeo, matTrim);
        bolt.position.set(cx * 1.02 * S, 0.082 * S, sz * 1.02 * S);
        animGroup.add(leg, pad, bolt);
    }
    legGeo.dispose(); padGeo.dispose(); boltGeo.dispose();

    const pedestalMesh = markNamedPart(makeMesh(
        'mortar_pedestal_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalW, 0.07 * S, 2, 2.45, 0.86)),
        matArmor
    ));
    pedestalMesh.position.set(0, L.plinthH + L.pedestalH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedestalMesh);

    const frontHatch = markNamedPart(makeMesh(
        'mortar_control_hatch',
        makeRecessedPanel(0.46 * S, 0.36 * S, 0.10 * S, 0.05 * S, 0.05 * S, 0.012 * S),
        matDarkSteel
    ));
    mountOnBounds(frontHatch, pedestalMesh, '+z', 0.018 * S, [0, -0.02 * S, 0], animGroup);

    const matDiagDecal = makeCanvasDecal('mat_mortar_diag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 54);
            ctx2d.lineTo(i * 44 + 22, h - 54);
            ctx2d.lineTo(i * 44 - 8, h);
            ctx2d.lineTo(i * 44 - 30, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 92);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('M-84 AUTO', w * 0.5, 76, w - 56);
        ctx2d.fillStyle = '#DCE6F2';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('READY // LOCK', w * 0.5, 128, w - 56);
    }, {
        width: 256, height: 256, roughness: 0.25, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.2
    });
    mountSurfaceDecal('mortar_diag_screen', frontHatch, matDiagDecal, [0.34 * S, 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearBox = makeMesh('mortar_rear_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.22 * S, 0.03 * S, 2, 2.5)), matDarkSteel);
    mountOnBounds(rearBox, pedestalMesh, '-z', 0.025 * S, [0, -0.04 * S, 0], animGroup);
    const finGeo = makeRoundedBox(0.46 * S, 0.028 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`mortar_base_fin_${f + 1}`, finGeo, matBrightSteel);
        fin.position.set(0, L.plinthH + 0.18 * S + f * 0.095 * S, rearBox.position.z - 0.11 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const gaugeHostGeo = makeLatheProfile([[0, 0], [0.125 * S, 0], [0.125 * S, 0.08 * S], [0.105 * S, 0.095 * S], [0, 0.095 * S]], 16);
    gaugeHostGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('mortar_pressure_housing', gaugeHostGeo, matDarkSteel);
    mountOnBounds(gaugeHousing, pedestalMesh, '-x', 0.02 * S, [0, 0.02 * S, 0.08 * S], animGroup);
    gaugeHostGeo.dispose();

    const matGauge = makeCanvasDecal('mat_mortar_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('mortar_pressure_dial', gaugeHousing, matGauge, [0.18 * S, 0.18 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.87, 0.48), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('mortar_slew_ring', slewGeo, matSlewGear));
    slewRing.position.set(0, L.pedestalTopY + 0.03 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // --- 2. 360-Degree Turret Yaw Assembly ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [0.58 * S, 0], [0.62 * S, 0.05 * S], [0.60 * S, L.deckH], [0.52 * S, L.deckH + 0.03 * S], [0, L.deckH + 0.03 * S]
    ], 16);
    const turretDeck = markNamedPart(makeMesh('mortar_turret_deck', deckGeo, matArmor));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const cheekPts = [
        [-0.30 * S, 0.14 * S], [0.34 * S, 0.14 * S], [0.24 * S, 0.48 * S],
        [0.06 * S, 0.56 * S], [-0.22 * S, 0.52 * S], [-0.34 * S, 0.32 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.10 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0.065 * S, 0.07 * S], [0, 0.07 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`mortar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.trunnionHalfW, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`mortar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matTrim);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfW + 0.045 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose(); capGeo.dispose();

    const bustleMesh = markNamedPart(makeMesh(
        'mortar_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bustleW, L.bustleH, L.bustleD, 0.045 * S, 2, 2.45, 0.92)),
        matArmor
    ));
    bustleMesh.position.set(0, L.bustleY, L.bustleZ);
    turretYawPivot.add(bustleMesh);

    const topHatch = makeMesh('mortar_top_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.07 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matDarkSteel);
    topHatch.position.set(0, L.turretTopY, L.bustleZ + 0.02 * S);
    turretYawPivot.add(topHatch);

    const matTopStencil = makeCanvasDecal('mat_mortar_top_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F2F5F8';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('04', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('MORTAR', w * 0.5, h * 0.78, w - 64);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('mortar_top_stencil', topHatch, matTopStencil, [0.36 * S, 0.24 * S], {
        face: '+y', surfaceOffset: 0.005 * S, parent: turretYawPivot
    });

    const ventGeo = makeRecessedPanel(0.24 * S, 0.16 * S, 0.06 * S, 0.03 * S, 0.03 * S, 0.008 * S);
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`mortar_bustle_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matDarkSteel);
        vent.rotation.y = Math.PI;
        vent.position.set(sgn * 0.20 * S, L.bustleY, L.bustleZ - L.bustleD * 0.5 - 0.01 * S);
        turretYawPivot.add(vent);
    }
    ventGeo.dispose();

    const mastBase = makeMesh('mortar_beacon_mast', makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.055 * S, 0.14 * S], [0.035 * S, 0.28 * S], [0, 0.28 * S]
    ], 10), matDarkSteel);
    mastBase.position.set(-0.28 * S, L.turretTopY - 0.02 * S, L.bustleZ - 0.12 * S);
    const beaconDome = makeMesh('mortar_status_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false);
    beaconDome.position.set(-0.28 * S, L.turretTopY + 0.28 * S, L.bustleZ - 0.12 * S);
    turretYawPivot.add(mastBase, beaconDome);

    // --- 3. Barrel Pitch & Recoil Mechanism ---
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 25] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.pitchRestRad, 0, 0] });

    const breechMesh = markNamedPart(makeMesh(
        'mortar_breech_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.44 * S, 0.04 * S, 2, 2.45)),
        matDarkSteel
    ));
    breechMesh.position.set(0, 0, -0.02 * S);
    barrelPitchOffset.add(breechMesh);

    const recupGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.56 * S], [0.045 * S, 0.58 * S], [0, 0.58 * S]
    ], 12);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`mortar_recuperator_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matBrightSteel);
        recup.position.set(sgn * 0.145 * S, -0.11 * S, 0.04 * S);
        barrelPitchOffset.add(recup);
    }
    recupGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelProfile = [
        [0, -0.14 * S],
        [L.rBarrelBase * 1.12, -0.14 * S],
        [L.rBarrelBase * 1.12, 0.18 * S],
        [L.rBarrelBase, 0.24 * S],
        [L.rBarrelTip * 1.04, L.barrelLen * 0.86],
        [L.rBarrelTip * 1.18, L.barrelLen * 0.90],
        [L.rBarrelTip * 1.18, L.barrelLen],
        [L.rBarrelTip * 0.72, L.barrelLen],
        [L.rBarrelTip * 0.72, L.barrelLen - 0.22 * S],
        [0, L.barrelLen - 0.22 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('mortar_main_barrel', barrelGeo, matDarkSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rBarrelBase * 1.08, -0.032 * S], [L.rBarrelBase * 1.12, 0], [L.rBarrelBase * 1.08, 0.032 * S], [0, 0.032 * S]
    ], 16);
    bandGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 3; b++) {
        const frac = 0.28 + b * 0.22;
        const band = makeMesh(`mortar_barrel_band_${b + 1}`, bandGeo, b === 1 ? matTrim : matBrightSteel);
        band.position.set(0, 0, L.barrelLen * frac);
        recoilPivot.add(band);
    }
    bandGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(L.rBarrelTip * 1.14, 0.018 * S, 8, 18);
    const muzzleRing = makeMesh('mortar_thermal_ring', muzzleRingGeo, matGlow, false);
    muzzleRing.position.set(0, 0, L.barrelLen * 0.92);
    recoilPivot.add(muzzleRing);
    muzzleRingGeo.dispose();

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot,
            [sgn * L.pistonX, L.pistonBaseY, L.pistonBaseZ],
            barrelPitchOffset,
            [sgn * L.pistonX, -0.09 * S, 0.36 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matDarkSteel, rod: matBrightSteel },
            { embed: 0.02 * S, maxStrokeRatio: 1.5 }
        );
    }

    // --- 4. Optional Structure: Blast Shields & Optical Targeting Pod ---
    if (L.hasBlastShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.46 * S, 0.52 * S, 0.02 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`mortar_blast_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor));
            shield.position.set(sgn * (L.trunnionHalfW + 0.12 * S), 0.38 * S, 0.16 * S);
            shield.rotation.set(0, -sgn * 0.22, sgn * 0.14);
            turretYawPivot.add(shield);

            makeStrutBetween(
                `mortar_shield_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.trunnionHalfW, 0.32 * S, 0.10 * S],
                [sgn * (L.trunnionHalfW + 0.11 * S), 0.34 * S, 0.16 * S],
                0.024 * S, matDarkSteel, { parent: turretYawPivot, embed: 0.02 * S }
            );
        }
        shieldGeo.dispose();

        const opticPod = markNamedPart(makeMesh(
            'mortar_optic_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.30 * S, 0.03 * S, 2, 2.45)),
            matDarkSteel
        ));
        opticPod.position.set(-(L.trunnionHalfW + 0.16 * S), 0.52 * S, -0.18 * S);
        turretYawPivot.add(opticPod);

        const opticLens = makeMesh('mortar_optic_lens', new THREE.SphereGeometry(L.rLens, 12, 10), matLens, false);
        opticLens.scale.set(1, 1, 0.45);
        opticLens.position.set(-(L.trunnionHalfW + 0.16 * S), 0.52 * S, -0.02 * S);
        const laserDot = makeMesh('mortar_laser_emitter', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        laserDot.position.set(-(L.trunnionHalfW + 0.21 * S), 0.57 * S, -0.025 * S);
        turretYawPivot.add(opticLens, laserDot);
    }

    // --- 5. Optional Structure: Autoloader Drum & Base Spare Mortar Shells ---
    if (L.hasAmmoDrum) {
        const drumGeo = makeLatheProfile([
            [0, -0.16 * S], [L.rDrum, -0.16 * S], [L.rDrum, 0.16 * S], [0, 0.16 * S]
        ], 16);
        drumGeo.rotateZ(Math.PI * 0.5);
        const drumMesh = markNamedPart(makeMesh('mortar_autoloader_drum', drumGeo, matArmor));
        drumMesh.position.set(L.trunnionHalfW + 0.22 * S, 0.36 * S, -0.22 * S);
        turretYawPivot.add(drumMesh);
        drumGeo.dispose();

        const drumHubGeo = makeLatheProfile([[0, 0], [0.10 * S, 0], [0.08 * S, 0.05 * S], [0, 0.05 * S]], 12);
        drumHubGeo.rotateZ(-Math.PI * 0.5);
        const drumHub = makeMesh('mortar_drum_hub', drumHubGeo, matTrim);
        drumHub.position.set(L.trunnionHalfW + 0.37 * S, 0.36 * S, -0.22 * S);
        turretYawPivot.add(drumHub);
        drumHubGeo.dispose();

        makeStrutBetween(
            'mortar_feed_chute',
            [L.trunnionHalfW + 0.14 * S, 0.38 * S, -0.14 * S],
            [0.14 * S, 0.42 * S, -0.06 * S],
            [0.055 * S, 0.055 * S], matTrim, { parent: turretYawPivot, embed: 0.03 * S }
        );

        const rackBase = makeMesh('mortar_spare_rack', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.44 * S, 0.02 * S, 2, 2.5)), matDarkSteel);
        rackBase.position.set(0.74 * S, L.plinthH + 0.05 * S, 0.06 * S);
        animGroup.add(rackBase);

        const shellGeo = makeLatheProfile([
            [0, 0], [L.rShell * 0.72, 0], [L.rShell * 0.72, 0.06 * S], [L.rShell, 0.12 * S],
            [L.rShell, 0.24 * S], [L.rShell * 0.55, 0.32 * S], [0, 0.36 * S]
        ], 10);
        for (let i = 0; i < 3; i++) {
            const shell = makeMesh(`mortar_spare_shell_${i + 1}`, shellGeo, matTrim);
            shell.position.set(0.74 * S, L.plinthH + 0.09 * S, -0.06 * S + i * 0.12 * S);
            animGroup.add(shell);
        }
        shellGeo.dispose();
    }

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', turretYawPivot, [0, L.bustleY, L.bustleZ - L.bustleD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addSocket('roof_mount', turretYawPivot, [0, L.turretTopY + 0.04 * S, L.bustleZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_mortar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, bustleMesh], { name: 'col_mortar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_mortar_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}