// Asset: tool_builder_gun | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi sci-fi industrial builder/constructor tool gun with prismatic recoil slide,
// spinning energy core chamber, zero-obstruction +Z emitter bore, and modular optic/coil attachments.

export const meta = {
    id: 'tool_builder_gun',
    name: 'Tool Builder Gun',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core', 'prismatic_recoil'],
    sceneTags: ['weapon', 'tool', 'gun', 'builder', 'constructor', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.28, max: 0.58, step: 0.05 },
        hasTopOptic: { type: 'boolean', group: 'structure', default: true },
        hasUnderbarrelCoil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pro Constructor Gun',
            values: { rarity: 'epic', accentColor: '', barrelLength: 0.42, hasTopOptic: true, hasUnderbarrelCoil: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Patch Pistol',
            values: { rarity: 'rare', accentColor: '', barrelLength: 0.28, hasTopOptic: false, hasUnderbarrelCoil: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Fab Cannon',
            values: { rarity: 'legendary', accentColor: '', barrelLength: 0.58, hasTopOptic: true, hasUnderbarrelCoil: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Holo-Builder',
            values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.44, hasTopOptic: true, hasUnderbarrelCoil: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Field Welder',
            values: { rarity: 'rare', accentColor: '#FF9E2C', barrelLength: 0.36, hasTopOptic: false, hasUnderbarrelCoil: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_wrench_hammer', 'holographic_blueprint_pad', 'constructor_utility_pack', 'modular_voxel_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.28, 0.58, 0.42);
    const hasTopOptic = options.hasTopOptic !== undefined ? Boolean(options.hasTopOptic) : true;
    const hasUnderbarrelCoil = options.hasUnderbarrelCoil !== undefined ? Boolean(options.hasUnderbarrelCoil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasTopOptic, hasUnderbarrelCoil, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { body: '#E8B028', frame: '#363E4A', metal: '#B8C4D0', brass: '#C89844', grip: '#2C313A', cable: '#4A525E', glow: '#00E5FF' },
        epic: { body: '#E06228', frame: '#2E343E', metal: '#BCC8D4', brass: '#D4A24C', grip: '#262B33', cable: '#424A56', glow: '#00E5FF' },
        legendary: { body: '#2F6FD6', frame: '#29303B', metal: '#DCE4EC', brass: '#E0AE4E', grip: '#242930', cable: '#3C4654', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelLen = barrelLength * S;
    const L = strictLayout({
        S,
        barrelLen,
        gripLen: 0.165 * S,
        rGrip: 0.025 * S,
        receiverW: 0.118 * S,
        receiverH: 0.135 * S,
        receiverZRear: -0.155 * S,
        receiverZFront: 0.195 * S,
        barrelY: 0.145 * S,
        barrelStartZ: 0.155 * S,
        muzzleZ: 0.155 * S + barrelLen,
        rBarrel: 0.029 * S,
        recoilStroke: Math.min(0.055 * S, barrelLen * 0.14),
        topRailY: 0.224 * S,
        topRailZ: 0.055 * S,
        offhandY: 0.032 * S,
        offhandZ: 0.155 * S + barrelLen * 0.42,
        rCore: 0.030 * S,
        rCoil: 0.026 * S,
        hasTopOptic: hasTopOptic ? 1 : 0,
        hasUnderbarrelCoil: hasUnderbarrelCoil ? 1 : 0
    });

    const matBody = makeMat('mat_gun_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.08, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_gun_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matMetal = makeMat('mat_gun_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_gun_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCable = makeMat('mat_gun_cable', 'secondary_trim', {
        color: pal.cable, roughness: 0.72, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gun_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_gun_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_body) matByName.mat_gun_body.color.set(p.body);
        if (matByName.mat_gun_frame) matByName.mat_gun_frame.color.set(p.frame);
        if (matByName.mat_gun_metal) matByName.mat_gun_metal.color.set(p.metal);
        if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
        if (matByName.mat_gun_core) {
            matByName.mat_gun_core.color.set(g);
            setDayEmissive(matByName.mat_gun_core, g, 0.38);
            setNightEmissive(matByName.mat_gun_core, g, 1.45);
        }
    });

    // 1. Ergonomic Pistol Grip (Strictly centered at [0, 0, 0] for grip-center socket contract)
    const gripGroup = markNamedPart(makeGroup('builder_grip_assembly'));
    const gripProfile = [
        [0, -0.095 * S], [L.rGrip * 1.18, -0.092 * S], [L.rGrip * 1.08, -0.055 * S],
        [L.rGrip * 0.96, -0.015 * S], [L.rGrip * 1.04, 0.025 * S], [L.rGrip * 1.16, 0.075 * S],
        [L.rGrip * 1.24, 0.098 * S], [0, 0.100 * S]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 16, [0.92, 1.0, 1.22]);
    const gripMesh = makeMesh('grip_handle', gripGeo, matGrip);
    gripMesh.rotation.x = 0.22;
    gripGroup.add(gripMesh);
    gripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (1.02 + 0.06 * Math.sin(y * 18 / S)),
        -0.065 * S, 0.055 * S,
        { turns: 4.5, thickness: 0.0045 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripWrap = makeMesh('grip_rubber_ribs', gripWrapGeo, matCable);
    gripWrap.rotation.x = 0.22;
    gripWrap.scale.set(0.94, 1.0, 1.20);
    gripGroup.add(gripWrap);
    gripWrapGeo.dispose();

    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.088 * S, 0.012 * S, 2, 2.5));
    const heelCap = makeMesh('grip_battery_heel', heelCapGeo, matBody);
    heelCap.position.set(0, -0.102 * S, -0.022 * S);
    heelCap.rotation.x = 0.18;
    gripGroup.add(heelCap);
    heelCapGeo.dispose();

    const heelBaseGeo = makeRoundedBox(0.058 * S, 0.018 * S, 0.076 * S, 0.006 * S, 2, 2.4);
    const heelBase = makeMesh('grip_heel_bumper', heelBaseGeo, matFrame);
    heelBase.position.set(0, -0.122 * S, -0.026 * S);
    heelBase.rotation.x = 0.18;
    gripGroup.add(heelBase);
    heelBaseGeo.dispose();

    const guardPts = [
        [0.018 * S, 0.088 * S], [0.115 * S, 0.088 * S], [0.118 * S, 0.022 * S],
        [0.092 * S, 0.002 * S], [0.014 * S, 0.008 * S], [0.014 * S, 0.024 * S],
        [0.085 * S, 0.020 * S], [0.098 * S, 0.034 * S], [0.096 * S, 0.072 * S],
        [0.018 * S, 0.072 * S]
    ];
    const trigGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.032 * S, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.12);
    const trigGuard = makeMesh('trigger_guard', trigGuardGeo, matFrame);
    gripGroup.add(trigGuard);
    trigGuardGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.048 * S, 0.082 * S], [0.068 * S, 0.082 * S], [0.056 * S, 0.036 * S], [0.042 * S, 0.042 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.10);
    const trigMesh = makeMesh('builder_trigger', trigGeo, matBrass);
    gripGroup.add(trigMesh);
    trigGeo.dispose();

    animGroup.add(gripGroup);

    // 2. Main Receiver Core & Chunky Armored Shrouds
    const receiverLen = L.receiverZFront - L.receiverZRear;
    const receiverMidZ = (L.receiverZFront + L.receiverZRear) * 0.5;

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW * 0.84, L.receiverH * 0.86, receiverLen * 0.94, 0.016 * S, 2, 2.5
    ));
    const spineMesh = markNamedPart(makeMesh('receiver_inner_chassis', spineGeo, matFrame));
    spineMesh.position.set(0, L.barrelY - 0.008 * S, receiverMidZ);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const shroudPts = [
        [L.receiverZRear + 0.012 * S, 0.092 * S],
        [0.018 * S, 0.076 * S],
        [L.receiverZFront, 0.096 * S],
        [L.receiverZFront + 0.014 * S, 0.168 * S],
        [0.145 * S, 0.210 * S],
        [-0.085 * S, 0.214 * S],
        [L.receiverZRear - 0.016 * S, 0.184 * S],
        [L.receiverZRear - 0.022 * S, 0.122 * S]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.receiverW, 0.014 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }), 0.14);
    const shroudMesh = markNamedPart(makeMesh('receiver_armor_shroud', shroudGeo, matBody));
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    // Recessed side cooling bays (+X and -X using upAxis directly)
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.026 * S, 0.056 * S, 0.125 * S, 0.010 * S, 0.012 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const ventMesh = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        ventMesh.position.set(sx * (L.receiverW * 0.50 + 0.002 * S), L.barrelY - 0.004 * S, 0.055 * S);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // Rear Power Cell Counterweight & Back-3/4 Polish (stock.z < 0)
    const rearPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW * 0.90, L.receiverH * 0.78, 0.074 * S, 0.016 * S, 2, 2.55
    ));
    const rearPack = markNamedPart(makeMesh('rear_power_pack', rearPackGeo, matFrame));
    rearPack.position.set(0, L.barrelY - 0.002 * S, L.receiverZRear - 0.036 * S);
    animGroup.add(rearPack);
    rearPackGeo.dispose();

    const rearPadGeo = makeRoundedBox(L.receiverW * 0.76, L.receiverH * 0.64, 0.024 * S, 0.008 * S, 2, 2.4);
    const rearPad = makeMesh('rear_rubber_bumper', rearPadGeo, matGrip);
    rearPad.position.set(0, L.barrelY - 0.002 * S, L.receiverZRear - 0.072 * S);
    animGroup.add(rearPad);
    rearPadGeo.dispose();

    const lanyardGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const lanyardRing = makeMesh('rear_lanyard_ring', lanyardGeo, matMetal);
    lanyardRing.position.set(0, L.barrelY - 0.058 * S, L.receiverZRear - 0.048 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardGeo.dispose();

    // 3. Exposed Matter-Synthesis Energy Core Chamber (core_pivot)
    const chamberHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.receiverW * 0.62, 0.042 * S, 0.115 * S, 0.010 * S, 2, 2.5
    ));
    const chamberHousing = makeMesh('core_chamber_cradle', chamberHousingGeo, matFrame);
    chamberHousing.position.set(0, L.topRailY - 0.016 * S, 0.045 * S);
    animGroup.add(chamberHousing);
    chamberHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topRailY + 0.008 * S, 0.045 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreGem = makeMesh('builder_energy_core', coreGemGeo, matCore, false);
    coreGem.scale.set(0.86, 0.86, 1.38);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    for (const sx of [-1, 1]) {
        const cageBarGeo = makeTaperedTube([
            [sx * 0.042 * S, L.topRailY - 0.018 * S, -0.012 * S],
            [sx * 0.046 * S, L.topRailY + 0.024 * S, 0.045 * S],
            [sx * 0.042 * S, L.topRailY - 0.018 * S, 0.102 * S]
        ], [0.007 * S, 0.008 * S, 0.007 * S], 10, 8);
        animGroup.add(makeMesh(`core_guard_rib_${sx > 0 ? 'l' : 'r'}`, cageBarGeo, matBrass));
        cageBarGeo.dispose();
    }

    // 4. Stepped Multi-Stage Emitter Barrel (+Z Bore Corridor Strictly Unobstructed)
    const barrelProfile = [
        [0, 0],
        [L.rBarrel * 1.32, 0.004 * S],
        [L.rBarrel * 1.28, barrelLen * 0.22],
        [L.rBarrel * 1.06, barrelLen * 0.28],
        [L.rBarrel * 1.02, barrelLen * 0.72],
        [L.rBarrel * 1.34, barrelLen * 0.78],
        [L.rBarrel * 1.38, barrelLen * 0.94],
        [L.rBarrel * 1.15, barrelLen],
        [L.rBarrel * 0.74, barrelLen],
        [L.rBarrel * 0.68, barrelLen - 0.022 * S],
        [0, barrelLen - 0.024 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 18);
    const barrelMesh = markNamedPart(makeMesh('emitter_barrel', barrelGeo, matMetal));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.barrelY, L.barrelStartZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const muzzleGlowRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.92, 0.0055 * S, 8, 18);
    const muzzleGlowRing = makeMesh('muzzle_emitter_ring', muzzleGlowRingGeo, matCore, false);
    muzzleGlowRing.position.set(0, L.barrelY, L.muzzleZ - 0.006 * S);
    animGroup.add(muzzleGlowRing);
    muzzleGlowRingGeo.dispose();

    // 5. Prismatic Recoil Slide Assembly (Strictly -Z backward recoil, zero +Z bore obstruction)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.barrelY, L.barrelStartZ + barrelLen * 0.34], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const slideCowlLen = barrelLen * 0.48;
    for (const sx of [-1, 1]) {
        const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.032 * S, 0.072 * S, slideCowlLen, 0.010 * S, 2, 2.5
        ));
        const cheek = makeMesh(`recoil_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
        cheek.position.set(sx * (L.rBarrel + 0.022 * S), 0, 0);
        recoilPivot.add(cheek);
        cheekGeo.dispose();

        const prongLen = Math.min(0.11 * S, barrelLen * 0.28);
        const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.016 * S], [prongLen, -0.009 * S], [prongLen, 0.009 * S], [0, 0.016 * S]
        ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const prong = makeMesh(`emitter_prong_${sx > 0 ? 'l' : 'r'}`, prongGeo, matBrass);
        prong.position.set(sx * (L.rBarrel + 0.024 * S), 0, slideCowlLen * 0.46);
        recoilPivot.add(prong);
        prongGeo.dispose();
    }

    const slideBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        (L.rBarrel + 0.034 * S) * 2, 0.024 * S, slideCowlLen * 0.72, 0.007 * S, 2, 2.45
    ));
    const slideBridgeTop = makeMesh('recoil_top_bridge', slideBridgeGeo, matFrame);
    slideBridgeTop.position.set(0, L.rBarrel + 0.026 * S, -slideCowlLen * 0.08);
    recoilPivot.add(slideBridgeTop);
    slideBridgeGeo.dispose();

    // Spinning brass emitter focusing collar mounted on recoil slide
    const emitterRingPivot = markNamedPart(mountPivotAtLocal('emitter_ring_pivot', recoilPivot, [0, 0, slideCowlLen * 0.28], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const collarRingGeo = new THREE.TorusGeometry(L.rBarrel + 0.018 * S, 0.009 * S, 8, 18);
    emitterRingPivot.add(makeMesh('emitter_focus_ring', collarRingGeo, matBrass));
    collarRingGeo.dispose();

    const finGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`emitter_focus_lug_${i}`, finGeo, matMetal);
        fin.position.set(Math.cos(ang) * (L.rBarrel + 0.024 * S), Math.sin(ang) * (L.rBarrel + 0.024 * S), 0);
        fin.rotation.z = ang;
        emitterRingPivot.add(fin);
    }
    finGeo.dispose();

    // 6. Structure Knob A: Top Holographic Blueprint Optic Sight
    const topRailGeo = makeRoundedBox(0.044 * S, 0.018 * S, 0.145 * S, 0.004 * S, 2, 2.4);
    const topRail = markNamedPart(makeMesh('top_optic_rail', topRailGeo, matFrame));
    topRail.position.set(0, L.topRailY - 0.008 * S, -0.058 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    if (hasTopOptic) {
        const opticGroup = markNamedPart(makeGroup('top_holo_optic'));
        opticGroup.position.set(0, L.topRailY + 0.004 * S, -0.056 * S);

        const optBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.028 * S, 0.118 * S, 0.008 * S, 2, 2.5));
        opticGroup.add(makeMesh('optic_base', optBaseGeo, matFrame));
        optBaseGeo.dispose();

        const optHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.088 * S, 0.012 * S, 2, 2.55));
        const optHood = makeMesh('optic_shroud', optHoodGeo, matBody);
        optHood.position.set(0, 0.040 * S, 0.004 * S);
        opticGroup.add(optHood);
        optHoodGeo.dispose();

        const lensGeo = makeRoundedBox(0.052 * S, 0.038 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const lensMesh = makeMesh('optic_holo_lens', lensGeo, matGlass, false);
        lensMesh.position.set(0, 0.042 * S, 0.045 * S);
        opticGroup.add(lensMesh);
        lensGeo.dispose();

        // Asymmetric left-side micro calibration laser pod
        const podGeo = makeLatheProfile([
            [0, -0.038 * S], [0.013 * S, -0.036 * S], [0.015 * S, 0.026 * S], [0.012 * S, 0.038 * S], [0, 0.038 * S]
        ], 12);
        const podMesh = makeMesh('optic_side_laser_pod', podGeo, matMetal);
        podMesh.rotation.x = Math.PI * 0.5;
        podMesh.position.set(0.044 * S, 0.032 * S, 0.008 * S);
        opticGroup.add(podMesh);
        podGeo.dispose();

        const podEyeGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const podEye = makeMesh('optic_laser_emitter', podEyeGeo, matCore, false);
        podEye.position.set(0.044 * S, 0.032 * S, 0.044 * S);
        opticGroup.add(podEye);
        podEyeGeo.dispose();

        animGroup.add(opticGroup);
    }

    // 7. Structure Knob B: Underbarrel Grav-Stabilizer Coil & Foregrip
    if (hasUnderbarrelCoil) {
        const coilGroup = markNamedPart(makeGroup('underbarrel_coil_module'));
        const coilLen = barrelLen * 0.52;
        const coilZ = L.barrelStartZ + coilLen * 0.52;
        const coilY = L.barrelY - 0.068 * S;

        const coilProfile = [
            [0, -coilLen * 0.5], [L.rCoil * 1.05, -coilLen * 0.48], [L.rCoil * 1.15, -coilLen * 0.25],
            [L.rCoil * 0.96, 0], [L.rCoil * 1.15, coilLen * 0.25], [L.rCoil * 1.02, coilLen * 0.48],
            [0, coilLen * 0.5]
        ];
        const coilGeo = makeLatheProfile(coilProfile, 14);
        const coilBody = makeMesh('grav_coil_core', coilGeo, matFrame);
        coilBody.rotation.x = Math.PI * 0.5;
        coilBody.position.set(0, coilY, coilZ);
        coilGroup.add(coilBody);
        coilGeo.dispose();

        const ringBandGeo = new THREE.TorusGeometry(L.rCoil * 1.12, 0.006 * S, 6, 14);
        for (const fz of [-0.30, 0.0, 0.30]) {
            const band = makeMesh(`grav_coil_band_${fz < 0 ? 'b' : fz > 0 ? 'f' : 'm'}`, ringBandGeo, matBrass);
            band.position.set(0, coilY, coilZ + fz * coilLen);
            coilGroup.add(band);
        }
        ringBandGeo.dispose();

        const strutGeo = makeRoundedBox(0.036 * S, 0.042 * S, 0.034 * S, 0.006 * S, 2, 2.4);
        const mountStrut = makeMesh('grav_coil_mount', strutGeo, matFrame);
        mountStrut.position.set(0, coilY + 0.034 * S, coilZ - coilLen * 0.22);
        coilGroup.add(mountStrut);
        strutGeo.dispose();

        const foregripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.088 * S, 0.052 * S, 0.012 * S, 2, 2.5));
        const foregrip = makeMesh('underbarrel_foregrip', foregripGeo, matGrip);
        foregrip.position.set(0, L.offhandY, L.offhandZ);
        foregrip.rotation.x = -0.15;
        coilGroup.add(foregrip);
        foregripGeo.dispose();

        animGroup.add(coilGroup);
    }

    // 8. Hero Asymmetry & Tertiary Chunky Hardware (Mode Dial + Side Power Conduit + Rivets)
    const dialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.002 * S], [0.024 * S, 0.014 * S], [0.018 * S, 0.020 * S], [0, 0.020 * S]
    ], 12);
    const modeDial = makeMesh('side_mode_selector_dial', dialGeo, matBrass);
    modeDial.rotation.z = -Math.PI * 0.5;
    modeDial.position.set(L.receiverW * 0.50, L.barrelY + 0.012 * S, -0.055 * S);
    animGroup.add(modeDial);
    dialGeo.dispose();

    const cableGeo = makeTaperedTube([
        [-L.receiverW * 0.44, L.barrelY - 0.020 * S, L.receiverZRear - 0.022 * S],
        [-L.receiverW * 0.62, L.barrelY - 0.034 * S, -0.060 * S],
        [-L.receiverW * 0.60, L.barrelY + 0.018 * S, 0.015 * S],
        [-L.receiverW * 0.44, L.topRailY - 0.014 * S, 0.045 * S]
    ], [0.011 * S, 0.010 * S, 0.010 * S, 0.011 * S], 14, 8);
    animGroup.add(makeMesh('side_power_conduit', cableGeo, matCable));
    cableGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [rz, ry] of [[-0.125, 0.182], [0.158, 0.180], [0.152, 0.108]]) {
            const riv = makeMesh(`receiver_rivet_${sx > 0 ? 'l' : 'r'}_${Math.round((rz + 0.2) * 100)}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.receiverW * 0.50 + 0.002 * S), ry * S, rz * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 9. High-Resolution 512px Canvas Decals (Side Telemetry + Rear Power Gauge)
    const sideDecalMat = makeCanvasDecal('mat_gun_side_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.body;
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 42, h - 38);
            ctx2d.lineTo(i * 44 + 20, h - 38);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('BLD-04', 28, 72, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('FAB-MODE', 28, 114, w - 56);
    }, {
        width: 256, height: 192, roughness: 0.30, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_decal_l', shroudMesh, sideDecalMat, [0.095 * S, 0.062 * S], {
        face: '+x', offsetUV: [-0.075 * S, 0.004 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearGaugeMat = makeCanvasDecal('mat_gun_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = i < 3 ? glowHex : '#3A424E';
            ctx2d.fillRect(26 + i * 52, 34, 40, h - 68);
        }
    }, {
        width: 256, height: 160, roughness: 0.24, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('rear_battery_gauge', rearPad, rearGaugeMat, [0.068 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, L.offhandZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.barrelY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.topRailY + 0.004 * S, -0.056 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_builder_gun_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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