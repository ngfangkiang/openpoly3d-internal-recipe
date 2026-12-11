// Asset: mech_laser_rifle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Mech Heavy Laser Rifle (5-Layer Vinyl Chibi Hard-Surface + Prismatic Recoil + Core Pivot)
// Rig: handheld_showcase | Pivot: grip-center ([0,0,0]) | Muzzle: +Z

export const meta = {
    id: 'mech_laser_rifle',
    name: 'Mech Laser Rifle',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'rifle', 'laser', 'mech', 'scifi', 'trooper', 'ranged', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.34, max: 0.64, step: 0.06 },
        shroudWidth: { type: 'number', group: 'proportion', default: 0.12, min: 0.095, max: 0.155, step: 0.015 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'full_tactical', options: ['stripped', 'optic_only', 'full_tactical'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Laser Rifle', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.48, shroudWidth: 0.12, attachmentStyle: 'full_tactical', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.34, shroudWidth: 0.095, attachmentStyle: 'stripped', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Siege Lance Rifle', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.64, shroudWidth: 0.155, attachmentStyle: 'full_tactical', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharge Nightbeam', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.52, shroudWidth: 0.12, attachmentStyle: 'full_tactical', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Marksman Pulse Rifle', values: { rarity: 'epic', accentColor: '#FF9E2C', barrelLength: 0.42, shroudWidth: 0.14, attachmentStyle: 'optic_only', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_plasma_blade', 'scifi_trooper_hero', 'mech_power_cell_pickup', 'tactical_jetpack_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.34, 0.64, 0.48);
    const shroudWidth = clamp(options.shroudWidth, 0.095, 0.155, 0.12);
    const attachmentStyle = pick(options.attachmentStyle, ['stripped', 'optic_only', 'full_tactical'], 'full_tactical');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, shroudWidth, attachmentStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { armor: '#C8D2DC', frame: '#3A414A', barrel: '#8E99A8', trim: '#525964', rubber: '#2E333B', glow: '#2F81F7' },
        epic: { armor: '#5A6475', frame: '#292E38', barrel: '#9AA6B6', trim: '#7A6898', rubber: '#232730', glow: '#A371F7' },
        legendary: { armor: '#DCE4EC', frame: '#323842', barrel: '#B8C4D0', trim: '#D4A24C', rubber: '#2C313A', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasScope = attachmentStyle === 'optic_only' || attachmentStyle === 'full_tactical';
    const hasCapacitor = attachmentStyle === 'full_tactical';

    const L = strictLayout({
        S,
        shroudW: shroudWidth * S,
        receiverLen: 0.32 * S,
        receiverH: 0.142 * S,
        receiverCenterY: 0.135 * S,
        receiverCenterZ: 0.08 * S,
        receiverTopY: 0.206 * S,
        railTopY: 0.228 * S,
        barrelY: 0.152 * S,
        barrelStartZ: 0.22 * S,
        barrelLen: barrelLength * S,
        barrelMaxZ: (0.22 + barrelLength) * S,
        muzzleZ: (0.22 + barrelLength + 0.018) * S,
        rBarrel: 0.025 * S,
        recoilStroke: 0.055 * S,
        handguardLen: barrelLength * 0.56 * S,
        stockRearZ: -0.32 * S,
        scopeY: 0.278 * S,
        scopeZ: 0.075 * S,
        rScope: 0.028 * S,
        capY: 0.056 * S,
        capZ: 0.31 * S,
        rCap: 0.036 * S,
        offhandY: hasCapacitor ? 0.015 * S : 0.076 * S,
        offhandZ: (0.22 + barrelLength * 0.32) * S,
        rRivet: 0.0085 * S
    });

    const matArmor = makeMat('mat_rifle_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rifle_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBarrel = makeMat('mat_rifle_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_rifle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_rifle_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_rifle_cable', 'secondary_trim', {
        color: '#3E4552', roughness: 0.72, metalness: 0.06, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_rifle_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matCore = makeMat('mat_rifle_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rifle_armor) matByName.mat_rifle_armor.color.set(p.armor);
        if (matByName.mat_rifle_frame) matByName.mat_rifle_frame.color.set(p.frame);
        if (matByName.mat_rifle_barrel) matByName.mat_rifle_barrel.color.set(p.barrel);
        if (matByName.mat_rifle_trim) matByName.mat_rifle_trim.color.set(p.trim);
        if (matByName.mat_rifle_rubber) matByName.mat_rifle_rubber.color.set(p.rubber);
        if (matByName.mat_rifle_core) {
            matByName.mat_rifle_core.color.set(g);
            setDayEmissive(matByName.mat_rifle_core, g, 0.45);
            setNightEmissive(matByName.mat_rifle_core, g, 1.65);
        }
    });

    // 1. Ergonomic Pistol Grip (centered at [0, 0, 0]) & Trigger Assembly
    const gripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, 0.072 * S], [0.030 * S, 0.072 * S], [0.016 * S, -0.008 * S],
        [0.002 * S, -0.095 * S], [-0.044 * S, -0.088 * S], [-0.036 * S, -0.004 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.12);
    const gripMesh = markNamedPart(makeMesh('rifle_pistol_grip', gripGeo, matRubber));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.062 * S, 0.008 * S, 2, 2.5));
    const heelMesh = makeMesh('rifle_grip_heel', heelGeo, matTrim);
    heelMesh.position.set(0, -0.096 * S, -0.022 * S);
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.016 * S, 0.066 * S], [0.112 * S, 0.066 * S], [0.104 * S, 0.012 * S],
        [0.012 * S, 0.004 * S], [0.014 * S, 0.020 * S], [0.088 * S, 0.026 * S],
        [0.094 * S, 0.052 * S], [0.018 * S, 0.052 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    animGroup.add(makeMesh('rifle_trigger_guard', trigGuardGeo, matFrame));
    trigGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.048 * S, 0.064 * S], [0.062 * S, 0.064 * S], [0.056 * S, 0.032 * S], [0.042 * S, 0.034 * S]
    ], 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(makeMesh('rifle_trigger', trigGeo, matTrim));
    trigGeo.dispose();

    // 2. Heavy Mech Buttstock (z < 0)
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.06 * S, 0.192 * S], [-0.295 * S, 0.184 * S], [-0.305 * S, 0.026 * S],
        [-0.242 * S, 0.026 * S], [-0.195 * S, 0.082 * S], [-0.06 * S, 0.088 * S]
    ], L.shroudW * 0.72, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const stockMesh = markNamedPart(makeMesh('rifle_buttstock', stockGeo, matArmor));
    animGroup.add(stockMesh);
    stockGeo.dispose();

    const buttpadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.78, 0.168 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    const buttpad = makeMesh('rifle_buttpad', buttpadGeo, matRubber);
    buttpad.position.set(0, 0.105 * S, L.stockRearZ + 0.012 * S);
    animGroup.add(buttpad);
    buttpadGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.82, 0.036 * S, 0.135 * S, 0.010 * S, 2, 2.5));
    const cheekRiser = makeMesh('rifle_cheek_riser', cheekGeo, matFrame);
    cheekRiser.position.set(0, 0.196 * S, -0.175 * S);
    animGroup.add(cheekRiser);
    cheekGeo.dispose();

    makeStrutBetween('stock_lower_brace', [0, 0.044 * S, -0.255 * S], [0, -0.088 * S, -0.024 * S], [0.014 * S, 0.012 * S], matFrame, { embed: 0.012 * S, parent: animGroup });

    // 3. Layered Hard-Surface Receiver Chassis & Shroud
    const coreChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.84, L.receiverH * 0.86, L.receiverLen * 1.06, 0.012 * S, 2, 2.5));
    const coreChassis = markNamedPart(makeMesh('rifle_receiver_chassis', coreChassisGeo, matFrame));
    coreChassis.position.set(0, L.receiverCenterY, L.receiverCenterZ);
    animGroup.add(coreChassis);
    coreChassisGeo.dispose();

    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.receiverH, L.receiverLen, 0.018 * S, 2, 2.65));
    const shroudMesh = markNamedPart(makeMesh('rifle_receiver_shroud', shroudGeo, matArmor));
    shroudMesh.position.set(0, L.receiverCenterY, L.receiverCenterZ);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    // Recessed side heat-vent bays (+X and -X)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.022 * S, 0.072 * S, 0.105 * S, 0.012 * S, 0.011 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), 0.12);
        const ventMesh = makeMesh(`receiver_side_vent_${side}`, ventGeo, matFrame);
        ventMesh.position.set(sgn * (L.shroudW * 0.5 + 0.004 * S), L.receiverCenterY - 0.004 * S, L.receiverCenterZ + 0.072 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();

        // Raised rear side armor cheek plate (unobstructed decal host)
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.082 * S, 0.118 * S, 0.005 * S, 2, 2.5));
        const plateMesh = makeMesh(`receiver_side_plate_${side}`, plateGeo, matFrame);
        plateMesh.position.set(sgn * (L.shroudW * 0.5 + 0.004 * S), L.receiverCenterY + 0.004 * S, L.receiverCenterZ - 0.072 * S);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        if (side === 'l') {
            const hudDecalMat = makeCanvasDecal('mat_rifle_hud_decal', (ctx2d, w, h) => {
                ctx2d.fillStyle = '#181E28';
                ctx2d.fillRect(0, 0, w, h);
                ctx2d.strokeStyle = glowHex;
                ctx2d.lineWidth = 8;
                ctx2d.strokeRect(10, 10, w - 20, h - 20);
                ctx2d.fillStyle = glowHex;
                ctx2d.font = 'bold 58px monospace';
                ctx2d.textAlign = 'center';
                ctx2d.fillText('98%', w * 0.5, h * 0.44, w - 40);
                ctx2d.fillStyle = '#DCE4EC';
                ctx2d.font = 'bold 28px sans-serif';
                ctx2d.fillText('MK-IV LASER', w * 0.5, h * 0.72, w - 40);
                for (let i = 0; i < 6; i++) {
                    ctx2d.fillStyle = i < 5 ? glowHex : '#3A414A';
                    ctx2d.fillRect(30 + i * 32, h * 0.80, 24, 18);
                }
            }, { width: 256, height: 192, roughness: 0.22, metalness: 0.15, emissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissiveIntensity: 0.85 });
            mountSurfaceDecal('rifle_telemetry_decal', plateMesh, hudDecalMat, [0.096 * S, 0.064 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });
        } else {
            const serialDecalMat = makeCanvasDecal('mat_rifle_serial_decal', (ctx2d, w, h) => {
                ctx2d.fillStyle = '#232832';
                ctx2d.fillRect(0, 0, w, h);
                ctx2d.fillStyle = pal.trim;
                ctx2d.fillRect(0, 0, w, 28);
                ctx2d.fillRect(0, h - 28, w, 28);
                ctx2d.fillStyle = '#DCE4EC';
                ctx2d.font = 'bold 42px monospace';
                ctx2d.textAlign = 'center';
                ctx2d.fillText('OP-04L', w * 0.5, h * 0.52, w - 32);
                ctx2d.fillStyle = pal.trim;
                ctx2d.font = 'bold 22px sans-serif';
                ctx2d.fillText('HIGH ENERGY', w * 0.5, h * 0.74, w - 32);
            }, { width: 256, height: 192, roughness: 0.32, metalness: 0.25 });
            mountSurfaceDecal('rifle_serial_decal', plateMesh, serialDecalMat, [0.096 * S, 0.064 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
        }
    }

    // Top Picatinny-Style Mech Rail + Notched Lugs (Top-Down Detail)
    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.26 * S, 0.005 * S, 2, 2.5));
    const railBase = markNamedPart(makeMesh('rifle_top_rail', railBaseGeo, matFrame));
    railBase.position.set(0, L.receiverTopY + 0.009 * S, L.receiverCenterZ - 0.01 * S);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.5));
    for (let i = 0; i < 6; i++) {
        const lug = makeMesh(`rail_lug_${i}`, lugGeo, matTrim);
        lug.position.set(0, L.railTopY - 0.002 * S, -0.045 * S + i * 0.046 * S);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Dorsal Reactor Cradle & Energy Core (`core_pivot`)
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.62, 0.042 * S, 0.095 * S, 0.009 * S, 2, 2.5));
    const cradle = makeMesh('rifle_core_cradle', cradleGeo, matTrim);
    cradle.position.set(0, L.receiverTopY + 0.002 * S, 0.195 * S);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.receiverTopY + 0.022 * S, 0.195 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    coreGeo.scale(0.85, 0.85, 1.45);
    corePivot.add(makeMesh('rifle_core_crystal', coreGeo, matCore, false));
    coreGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`core_guard_bar_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.032 * S, L.receiverTopY + 0.032 * S, 0.152 * S], [sgn * 0.032 * S, L.receiverTopY + 0.032 * S, 0.238 * S], 0.0055 * S, matBarrel, { embed: 0.008 * S, parent: animGroup });
    }

    // 5. Ventilated Forward Handguard + Hero Asymmetric Conduit & Sensor Pod
    const hgCenterZ = L.barrelStartZ + L.handguardLen * 0.5;
    const hgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW * 0.90, 0.112 * S, L.handguardLen, 0.016 * S, 2, 2.65));
    const handguard = markNamedPart(makeMesh('rifle_handguard', hgGeo, matArmor));
    handguard.position.set(0, L.barrelY - 0.012 * S, hgCenterZ);
    animGroup.add(handguard);
    hgGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, L.handguardLen * 0.82, 0.006 * S, 2, 2.5));
        const rib = makeMesh(`handguard_rib_${side}`, ribGeo, matTrim);
        rib.position.set(sgn * (L.shroudW * 0.45 + 0.005 * S), L.barrelY - 0.008 * S, hgCenterZ);
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // Asymmetric +X braided plasma conduit cable from receiver to handguard
    const conduitGeo = makeTaperedTube([
        [L.shroudW * 0.44, L.receiverCenterY - 0.025 * S, 0.155 * S],
        [L.shroudW * 0.64, L.receiverCenterY - 0.048 * S, 0.215 * S],
        [L.shroudW * 0.62, L.barrelY - 0.038 * S, 0.285 * S],
        [L.shroudW * 0.40, L.barrelY - 0.024 * S, 0.315 * S]
    ], [0.011 * S, 0.012 * S, 0.012 * S, 0.010 * S], 14, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('rifle_power_conduit', conduitGeo, matCable)));
    conduitGeo.dispose();

    // Asymmetric -X tactical laser rangefinder pod
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.038 * S, 0.092 * S, 0.007 * S, 2, 2.5));
    const podMesh = markNamedPart(makeMesh('rifle_rangefinder_pod', podGeo, matFrame));
    podMesh.position.set(-(L.shroudW * 0.45 + 0.020 * S), L.barrelY + 0.012 * S, hgCenterZ + L.handguardLen * 0.12);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podLensGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.012 * S], [0, 0.012 * S]], 12);
    podLensGeo.rotateX(Math.PI * 0.5);
    const podLens = makeMesh('rifle_rangefinder_lens', podLensGeo, matCore, false);
    podLens.position.set(-(L.shroudW * 0.45 + 0.020 * S), L.barrelY + 0.012 * S, hgCenterZ + L.handguardLen * 0.12 + 0.044 * S);
    animGroup.add(podLens);
    podLensGeo.dispose();

    // 6. Reciprocating Laser Barrel Assembly (`recoil_slide_pivot`, slides backward -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));
    const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.18, 0], [L.rBarrel * 1.18, L.barrelLen * 0.52],
        [L.rBarrel * 0.94, L.barrelLen * 0.56], [L.rBarrel * 0.94, L.barrelLen * 0.88],
        [L.rBarrel * 1.14, L.barrelLen * 0.92], [L.rBarrel * 1.14, L.barrelLen],
        [L.rBarrel * 0.72, L.barrelLen], [0, L.barrelLen - 0.014 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    recoilOffset.add(markNamedPart(makeMesh('rifle_laser_barrel', barrelGeo, matBarrel)));
    barrelGeo.dispose();

    // Heat-sink emitter cooling collars along exposed forward barrel
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.48, 0], [L.rBarrel * 1.48, 0.018 * S], [0, 0.018 * S]
    ], 14);
    collarGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const cz = L.barrelLen * (0.60 + i * 0.095);
        const collar = makeMesh(`barrel_cooling_collar_${i}`, collarGeo, i === 1 ? matTrim : matFrame);
        collar.position.set(0, 0, cz);
        recoilOffset.add(collar);
    }
    collarGeo.dispose();

    // Localized glowing plasma emitter rails on barrel flanks (strictly clear of +Z bore)
    const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.barrelLen * 0.28, 0.003 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`barrel_emitter_strip_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matCore, false);
        strip.position.set(sgn * (L.rBarrel * 0.98), 0, L.barrelLen * 0.72);
        recoilOffset.add(strip);
    }
    stripGeo.dispose();

    // Chunky twin-prong beveled muzzle brake (zero obstruction of central +Z bore!)
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.barrelLen - 0.075 * S, 0.014 * S], [L.barrelLen + 0.008 * S, 0.014 * S],
        [L.barrelLen - 0.006 * S, 0.044 * S], [L.barrelLen - 0.068 * S, 0.040 * S]
    ], 0.046 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const upperProng = markNamedPart(makeMesh('muzzle_brake_upper', prongGeo, matFrame));
    upperProng.position.set(0, L.rBarrel * 0.58, 0);
    recoilOffset.add(upperProng);
    const lowerProng = makeMesh('muzzle_brake_lower', prongGeo, matFrame);
    lowerProng.scale.set(1, -1, 1);
    lowerProng.position.set(0, -L.rBarrel * 0.58, 0);
    recoilOffset.add(lowerProng);
    prongGeo.dispose();

    // 7. Conditional Attachments (`attachmentStyle`: optic & underbarrel capacitor)
    if (hasScope) {
        const scopeBodyGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rScope * 0.92, -0.095 * S], [L.rScope * 0.92, -0.045 * S],
            [L.rScope * 0.78, -0.032 * S], [L.rScope * 0.78, 0.036 * S],
            [L.rScope * 1.12, 0.054 * S], [L.rScope * 1.12, 0.098 * S], [0, 0.098 * S]
        ], 16);
        scopeBodyGeo.rotateX(Math.PI * 0.5);
        const scopeBody = markNamedPart(makeMesh('rifle_tactical_scope', scopeBodyGeo, matFrame));
        scopeBody.position.set(0, L.scopeY, L.scopeZ);
        animGroup.add(scopeBody);
        scopeBodyGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [L.rScope * 0.96, 0], [L.rScope * 0.96, 0.008 * S], [0, 0.008 * S]], 14);
        lensGeo.rotateX(Math.PI * 0.5);
        const frontLens = makeMesh('scope_lens_front', lensGeo, matGlass, false);
        frontLens.position.set(0, L.scopeY, L.scopeZ + 0.095 * S);
        animGroup.add(frontLens);
        const rearLens = makeMesh('scope_lens_rear', lensGeo, matGlass, false);
        rearLens.position.set(0, L.scopeY, L.scopeZ - 0.098 * S);
        animGroup.add(rearLens);
        lensGeo.dispose();

        const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.056 * S, 0.026 * S, 0.006 * S, 2, 2.5));
        for (const [idx, mz] of [L.scopeZ - 0.042 * S, L.scopeZ + 0.038 * S].entries()) {
            const mnt = makeMesh(`scope_mount_${idx}`, mountGeo, matTrim);
            mnt.position.set(0, L.railTopY + 0.024 * S, mz);
            animGroup.add(mnt);
        }
        mountGeo.dispose();

        const dialGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const topDial = makeMesh('scope_elevation_dial', dialGeo, matTrim);
        topDial.position.set(0, L.scopeY + L.rScope * 0.72, L.scopeZ);
        animGroup.add(topDial);
        dialGeo.dispose();
    }

    if (hasCapacitor) {
        const capGeo = makeLatheProfile([
            [0, -0.088 * S], [L.rCap * 0.88, -0.088 * S], [L.rCap, -0.072 * S],
            [L.rCap, 0.072 * S], [L.rCap * 0.88, 0.088 * S], [0, 0.088 * S]
        ], 16);
        capGeo.rotateX(Math.PI * 0.5);
        const capMesh = markNamedPart(makeMesh('rifle_underbarrel_capacitor', capGeo, matFrame));
        capMesh.position.set(0, L.capY, L.capZ);
        animGroup.add(capMesh);
        capGeo.dispose();

        const capBandGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rCap * 1.08, -0.016 * S], [L.rCap * 1.08, 0.016 * S], [0, 0.016 * S]
        ], 14);
        capBandGeo.rotateX(Math.PI * 0.5);
        const capGlowBand = makeMesh('capacitor_charge_ring', capBandGeo, matCore, false);
        capGlowBand.position.set(0, L.capY, L.capZ);
        animGroup.add(capGlowBand);
        capBandGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.092 * S, 0.008 * S, 2, 2.5));
        const bracket = makeMesh('capacitor_mount_bracket', bracketGeo, matTrim);
        bracket.position.set(0, L.capY + 0.036 * S, L.capZ);
        animGroup.add(bracket);
        bracketGeo.dispose();

        const fgGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, 0.025 * S], [0.024 * S, 0.025 * S], [0.014 * S, -0.068 * S], [-0.024 * S, -0.064 * S]
        ], 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
        const foregrip = markNamedPart(makeMesh('rifle_foregrip', fgGeo, matRubber));
        foregrip.position.set(0, L.capY - 0.028 * S, L.capZ + 0.025 * S);
        animGroup.add(foregrip);
        fgGeo.dispose();
    }

    // 8. Chunky 1.5x Vinyl-Chibi Domed Hardware Rivets
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sgn of [-1, 1]) {
        for (const [idx, rz] of [-0.035 * S, 0.195 * S, hgCenterZ - L.handguardLen * 0.34, hgCenterZ + L.handguardLen * 0.34].entries()) {
            const riv = makeMesh(`rifle_rivet_${sgn > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBarrel);
            riv.position.set(sgn * (idx < 2 ? L.shroudW * 0.50 : L.shroudW * 0.45), L.receiverCenterY + 0.044 * S, rz);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 9. Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilOffset, [0, 0, L.barrelLen + 0.018 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.railTopY, L.scopeZ], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_rifle_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}