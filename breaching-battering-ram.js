// Asset: breaching_battering_ram | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical two-handed breaching battering ram (handheld_weapon / handheld_showcase)
// Grip origin locked at [0, 0, 0], strike face along +Y, handles along +Z, barrel along -Z

export const meta = {
    id: 'breaching_battering_ram',
    name: 'Tactical Breaching Battering Ram',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'breaching', 'ram', 'battering_ram', 'tactical', 'swat', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'swat_obsidian', options: ['swat_obsidian', 'rescue_amber', 'cyber_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ramLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.12, step: 0.06 },
        strikeHeadStyle: { type: 'select', group: 'structure', default: 'studded_anvil', options: ['flat_bumper', 'studded_anvil', 'kinetic_wedge'] },
        hasTacticalRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SWAT Entry Ram',
            values: { finish: 'swat_obsidian', accentColor: '', ramLength: 0.92, strikeHeadStyle: 'studded_anvil', hasTacticalRail: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Door Breacher',
            values: { finish: 'rescue_amber', accentColor: '', ramLength: 0.76, strikeHeadStyle: 'flat_bumper', hasTacticalRail: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Heavy Siege Breacher',
            values: { finish: 'cyber_titanium', accentColor: '', ramLength: 1.12, strikeHeadStyle: 'kinetic_wedge', hasTacticalRail: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Raid Breacher',
            values: { finish: 'swat_obsidian', accentColor: '#00E5FF', ramLength: 0.98, strikeHeadStyle: 'studded_anvil', hasTacticalRail: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rescue Wedge Ram',
            values: { finish: 'rescue_amber', accentColor: '#FF9E2C', ramLength: 0.86, strikeHeadStyle: 'kinetic_wedge', hasTacticalRail: false, nightMode: false, scale: 1.02 }
        }
    },
    relatedAssets: ['tactical_riot_shield', 'breacher_halligan_bar', 'swat_entry_trooper', 'reinforced_security_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['swat_obsidian', 'rescue_amber', 'cyber_titanium'], 'swat_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ramLength = clamp(options.ramLength, 0.76, 1.12, 0.92);
    const strikeHeadStyle = pick(options.strikeHeadStyle, ['flat_bumper', 'studded_anvil', 'kinetic_wedge'], 'studded_anvil');
    const hasTacticalRail = options.hasTacticalRail !== undefined ? Boolean(options.hasTacticalRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, ramLength, strikeHeadStyle, hasTacticalRail, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'cyber_titanium' ? 'epic' : 'rare'
    });

    const PALETTES = {
        swat_obsidian: {
            body: '#353C46', steel: '#B8C4D0', dark: '#232830',
            rubber: '#25282E', hazard: '#D4A24C', strap: '#2F3640', glow: '#00E5FF'
        },
        rescue_amber: {
            body: '#C94436', steel: '#C2CDD8', dark: '#2A2F36',
            rubber: '#24272C', hazard: '#F2B632', strap: '#3E4550', glow: '#FF9E2C'
        },
        cyber_titanium: {
            body: '#6E7B8B', steel: '#DCE4EC', dark: '#28303B',
            rubber: '#22262C', hazard: '#2F81F7', strap: '#323C4A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.swat_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyBotY = -0.22 * S;
    const ramLen = ramLength * S;
    const bodyTopY = bodyBotY + ramLen;
    const headH = (strikeHeadStyle === 'kinetic_wedge' ? 0.165 : (strikeHeadStyle === 'studded_anvil' ? 0.145 : 0.125)) * S;

    const L = strictLayout({
        S,
        ramLen,
        bodyZ: -0.132 * S,
        bodyBotY,
        bodyTopY,
        rearBotY: bodyBotY - 0.068 * S,
        headH,
        headTopY: bodyTopY + headH,
        rBarrel: 0.066 * S,
        rHead: 0.094 * S,
        rGrip: 0.024 * S,
        gripLen: 0.156 * S,
        frontGripY: ramLen * 0.37,
        shroudY: bodyBotY + ramLen * 0.50,
        shroudW: 0.154 * S,
        shroudH: ramLen * 0.34,
        shroudD: 0.148 * S,
        coreY: bodyTopY - 0.115 * S
    });

    const matBody = makeMat('mat_ram_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_ram_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matDark = makeMat('mat_ram_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_ram_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matHazard = makeMat('mat_ram_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.08
    });
    const matStrap = makeMat('mat_ram_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_ram_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_ram_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.swat_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ram_body) matByName.mat_ram_body.color.set(p.body);
        if (matByName.mat_ram_steel) matByName.mat_ram_steel.color.set(p.steel);
        if (matByName.mat_ram_dark) matByName.mat_ram_dark.color.set(p.dark);
        if (matByName.mat_ram_hazard) matByName.mat_ram_hazard.color.set(p.hazard);
        if (matByName.mat_ram_strap) matByName.mat_ram_strap.color.set(p.strap);
        if (matByName.mat_ram_core) {
            matByName.mat_ram_core.color.set(g);
            setDayEmissive(matByName.mat_ram_core, g, 0.35);
            setNightEmissive(matByName.mat_ram_core, g, 1.45);
        }
    });

    const segBarrel = lodSeg(16, 10);
    const segGrip = lodSeg(14, 10);

    // 1. Primary Heavy Ram Barrel (watertight LatheProfile along +Y)
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyBotY],
        [L.rBarrel * 0.88, L.bodyBotY],
        [L.rBarrel * 0.96, L.bodyBotY + 0.025 * S],
        [L.rBarrel, L.bodyBotY + 0.08 * S],
        [L.rBarrel * 0.92, L.bodyBotY + 0.14 * S],
        [L.rBarrel, L.bodyBotY + L.ramLen * 0.32],
        [L.rBarrel, L.bodyBotY + L.ramLen * 0.76],
        [L.rBarrel * 0.94, L.bodyTopY - 0.12 * S],
        [L.rBarrel * 1.08, L.bodyTopY - 0.04 * S],
        [L.rBarrel * 1.12, L.bodyTopY],
        [0, L.bodyTopY]
    ], segBarrel), 0.12);
    const barrelMesh = markNamedPart(makeMesh('ram_main_barrel', barrelGeo, matBody));
    barrelMesh.position.set(0, 0, L.bodyZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    // 2. Sculpted Mid-Section Armor Shroud & Recessed Side Panels
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shroudW, L.shroudH, L.shroudD, 0.018 * S, 2, 2.55), 0.14);
    const shroudMesh = markNamedPart(makeMesh('ram_armor_shroud', shroudGeo, matBody));
    shroudMesh.position.set(0, L.shroudY, L.bodyZ);
    animGroup.add(shroudMesh);
    shroudGeo.dispose();

    const ventD = 0.018 * S;
    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(ventD, L.shroudH * 0.44, L.shroudD * 0.56, 0.014 * S, 0.008 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x', omitBack: false
        });
        const ventMesh = makeMesh(`ram_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matDark);
        ventMesh.position.set(sx * (L.shroudW * 0.5 + ventD * 0.42), L.shroudY - L.shroudH * 0.16, L.bodyZ);
        animGroup.add(ventMesh);
        ventGeo.dispose();
    }

    // Rear spine gauge boss (-Z face of shroud for back_34 visual richness)
    const gaugeBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]
    ], segGrip), 0.12);
    const gaugeBoss = markNamedPart(makeMesh('ram_rear_gauge_boss', gaugeBossGeo, matDark));
    gaugeBoss.rotation.x = -Math.PI * 0.5;
    gaugeBoss.position.set(0, L.shroudY + L.shroudH * 0.14, L.bodyZ - L.shroudD * 0.5 + 0.006 * S);
    animGroup.add(gaugeBoss);
    gaugeBossGeo.dispose();

    // 3. Reinforced Structural Clamp Collars & Hazard Band
    const collarYs = [L.bodyBotY + 0.11 * S, L.bodyBotY + L.ramLen * 0.72, L.bodyTopY - 0.062 * S];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rBarrel + 0.012 * S, -0.022 * S],
        [L.rBarrel + 0.016 * S, -0.014 * S], [L.rBarrel + 0.016 * S, 0.014 * S],
        [L.rBarrel + 0.012 * S, 0.022 * S], [0, 0.022 * S]
    ], segBarrel), 0.14);
    for (const [idx, cy] of collarYs.entries()) {
        const colMat = idx === 2 ? matHazard : matDark;
        const colMesh = markNamedPart(makeMesh(`ram_clamp_collar_${idx + 1}`, collarGeo, colMat));
        colMesh.position.set(0, cy, L.bodyZ);
        animGroup.add(colMesh);
    }
    collarGeo.dispose();

    // 4. Ergonomic Dual Handles (Rear at [0,0,0], Front at [0, frontGripY, 0]) + Forged Gusset Bridges
    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.5],
        [L.rGrip * 1.24, -L.gripLen * 0.5],
        [L.rGrip * 1.26, -L.gripLen * 0.40],
        [L.rGrip * 0.96, -L.gripLen * 0.34],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, L.gripLen * 0.34],
        [L.rGrip * 1.26, L.gripLen * 0.40],
        [L.rGrip * 1.24, L.gripLen * 0.5],
        [0, L.gripLen * 0.5]
    ], segGrip);

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.bodyZ - 0.015 * S, -0.024 * S],
        [0.026 * S, -0.018 * S],
        [0.032 * S, 0.016 * S],
        [-0.018 * S, 0.022 * S],
        [L.bodyZ - 0.015 * S, 0.032 * S]
    ], 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);

    const handleCenters = [
        { tag: 'rear', y: 0 },
        { tag: 'front', y: L.frontGripY }
    ];
    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
    for (const hInfo of handleCenters) {
        const gripMesh = markNamedPart(makeMesh(`ram_handle_${hInfo.tag}`, gripGeo, matRubber));
        gripMesh.position.set(0, hInfo.y, 0);
        animGroup.add(gripMesh);

        for (const [bIdx, sy] of [-1, 1].entries()) {
            const brk = markNamedPart(makeMesh(`ram_handle_bracket_${hInfo.tag}_${bIdx + 1}`, gussetGeo, matDark));
            brk.position.set(0, hInfo.y + sy * (L.gripLen * 0.5 + 0.012 * S), 0);
            if (sy < 0) brk.scale.y = 1;
            animGroup.add(brk);

            for (const sx of [-1, 1]) {
                const bolt = makeMesh(`ram_bracket_bolt_${hInfo.tag}_${bIdx + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matSteel);
                bolt.rotation.z = Math.PI * 0.5;
                bolt.position.set(sx * 0.024 * S, hInfo.y + sy * (L.gripLen * 0.5 + 0.014 * S), L.bodyZ * 0.45);
                animGroup.add(bolt);
            }
        }
    }
    gripGeo.dispose();
    gussetGeo.dispose();

    // Knuckle-Guard Shield on Front Handle (+Z lead hand protection)
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.044 * S, -L.gripLen * 0.58],
        [0.044 * S, -L.gripLen * 0.58],
        [0.056 * S, 0],
        [0.044 * S, L.gripLen * 0.58],
        [-0.044 * S, L.gripLen * 0.58],
        [-0.056 * S, 0]
    ], 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const knuckleGuard = markNamedPart(makeMesh('ram_knuckle_guard', guardGeo, matBody));
    knuckleGuard.position.set(0, L.frontGripY, 0.056 * S);
    animGroup.add(knuckleGuard);
    guardGeo.dispose();

    const guardLinkGeo = makeRoundedBox(0.036 * S, 0.024 * S, 0.058 * S, 0.007 * S, 2, 2.4);
    for (const sy of [-1, 1]) {
        const link = makeMesh(`ram_knuckle_link_${sy > 0 ? 'top' : 'bot'}`, guardLinkGeo, matDark);
        link.position.set(0, L.frontGripY + sy * (L.gripLen * 0.5 + 0.012 * S), 0.030 * S);
        animGroup.add(link);
    }
    guardLinkGeo.dispose();

    // 5. Kinetic Energy Capacitor Core (core_pivot) mounted on +Z upper barrel
    const coreHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.068 * S, 0.012 * S, 2, 2.5), 0.12);
    const coreHousing = markNamedPart(makeMesh('ram_core_housing', coreHousingGeo, matDark));
    coreHousing.position.set(0, L.coreY, L.bodyZ + L.rBarrel * 0.72);
    animGroup.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.bodyZ + L.rBarrel + 0.022 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.15);
    corePivot.add(makeMesh('ram_kinetic_core', gemGeo, matCore, false));
    gemGeo.dispose();

    const cageBarGeo = makeRoundedBox(0.012 * S, 0.086 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`ram_core_guard_${sx > 0 ? 'l' : 'r'}`, cageBarGeo, matSteel);
        bar.position.set(sx * 0.036 * S, L.coreY, L.bodyZ + L.rBarrel + 0.034 * S);
        animGroup.add(bar);
    }
    cageBarGeo.dispose();

    // 6. Heavy Breaching Strike Head (+Y Tip — Structure Knob Branching)
    const headBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyTopY - 0.022 * S],
        [L.rBarrel * 0.98, L.bodyTopY - 0.022 * S],
        [L.rHead * 0.92, L.bodyTopY + 0.022 * S],
        [L.rHead, L.bodyTopY + 0.048 * S],
        [L.rHead, L.bodyTopY + 0.092 * S],
        [L.rHead * 0.90, L.bodyTopY + 0.104 * S],
        [0, L.bodyTopY + 0.104 * S]
    ], segBarrel), 0.15);
    const headBase = markNamedPart(makeMesh('ram_strike_head_base', headBaseGeo, matSteel));
    headBase.position.set(0, 0, L.bodyZ);
    animGroup.add(headBase);
    headBaseGeo.dispose();

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rHead * 1.05, Math.sin(a) * L.rHead * 1.05]);
    }
    const octCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.044 * S, 0.010 * S, {
        axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
    }), 0.15);
    const octCollar = markNamedPart(makeMesh('ram_strike_oct_collar', octCollarGeo, matDark));
    octCollar.position.set(0, L.bodyTopY + 0.056 * S, L.bodyZ);
    animGroup.add(octCollar);
    octCollarGeo.dispose();

    let actualTipY = L.bodyTopY + 0.115 * S;
    if (strikeHeadStyle === 'flat_bumper') {
        const padGeo = makeLatheProfile([
            [0, L.bodyTopY + 0.094 * S],
            [L.rHead * 0.96, L.bodyTopY + 0.094 * S],
            [L.rHead * 0.98, L.bodyTopY + 0.122 * S],
            [L.rHead * 0.84, L.bodyTopY + 0.136 * S],
            [0, L.bodyTopY + 0.136 * S]
        ], segBarrel);
        const padMesh = markNamedPart(makeMesh('ram_strike_rubber_pad', padGeo, matRubber));
        padMesh.position.set(0, 0, L.bodyZ);
        animGroup.add(padMesh);
        padGeo.dispose();
        actualTipY = L.bodyTopY + 0.136 * S;
    } else if (strikeHeadStyle === 'studded_anvil') {
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.008 * S, 0.020 * S, 0.036 * S, 6)), 0.16);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const stud = makeMesh(`ram_breach_stud_${i + 1}`, studGeo, matSteel);
            stud.position.set(Math.cos(a) * L.rHead * 0.58, L.bodyTopY + 0.114 * S, L.bodyZ + Math.sin(a) * L.rHead * 0.58);
            animGroup.add(stud);
        }
        studGeo.dispose();

        const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.030 * S, 0.044 * S, 8)), 0.16);
        const centerBoss = markNamedPart(makeMesh('ram_strike_center_boss', bossGeo, matHazard));
        centerBoss.position.set(0, L.bodyTopY + 0.118 * S, L.bodyZ);
        animGroup.add(centerBoss);
        bossGeo.dispose();
        actualTipY = L.bodyTopY + 0.142 * S;
    } else {
        // kinetic_wedge: twin armored breaching wedge jaws + kinetic discharge ring
        const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.rHead * 0.82, 0],
            [L.rHead * 0.82, 0],
            [L.rHead * 0.52, 0.068 * S],
            [-L.rHead * 0.52, 0.068 * S]
        ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.16);
        for (const sx of [-1, 1]) {
            const jaw = markNamedPart(makeMesh(`ram_wedge_jaw_${sx > 0 ? 'l' : 'r'}`, wedgeGeo, matSteel));
            jaw.position.set(sx * 0.044 * S, L.bodyTopY + 0.094 * S, L.bodyZ);
            animGroup.add(jaw);
        }
        wedgeGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(L.rHead * 0.62, 0.010 * S, 8, segBarrel);
        const glowRing = markNamedPart(makeMesh('ram_kinetic_ring', ringGeo, matCore, false));
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, L.bodyTopY + 0.104 * S, L.bodyZ);
        animGroup.add(glowRing);
        ringGeo.dispose();
        actualTipY = L.bodyTopY + 0.165 * S;
    }

    // 7. Rear Counterweight Pommel, Rubber Floor Bumper & Skinned Tactical Lanyard
    const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rearBotY + 0.018 * S],
        [L.rBarrel * 0.86, L.rearBotY + 0.018 * S],
        [L.rBarrel * 1.04, L.bodyBotY - 0.016 * S],
        [L.rBarrel * 1.04, L.bodyBotY + 0.016 * S],
        [0, L.bodyBotY + 0.016 * S]
    ], segBarrel), 0.12);
    const rearCap = markNamedPart(makeMesh('ram_rear_counterweight', rearCapGeo, matSteel));
    rearCap.position.set(0, 0, L.bodyZ);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const rearPadGeo = makeLatheProfile([
        [0, L.rearBotY],
        [L.rBarrel * 0.72, L.rearBotY],
        [L.rBarrel * 0.88, L.rearBotY + 0.022 * S],
        [0, L.rearBotY + 0.022 * S]
    ], segBarrel);
    const rearPad = markNamedPart(makeMesh('ram_rear_bumper', rearPadGeo, matRubber));
    rearPad.position.set(0, 0, L.bodyZ);
    animGroup.add(rearPad);
    rearPadGeo.dispose();

    const slingRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const slingRing = makeMesh('ram_sling_ring', slingRingGeo, matDark);
    slingRing.position.set(0, L.rearBotY - 0.010 * S, L.bodyZ);
    animGroup.add(slingRing);
    slingRingGeo.dispose();

    if (roleProfile.enableTasselOrPlume || hasTacticalRail) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.rearBotY - 0.018 * S, L.bodyZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('ram_wrist_lanyard', [
            [0, 0, 0], [0.012 * S, -0.068 * S, -0.008 * S], [0.018 * S, -0.135 * S, -0.014 * S]
        ], [0.014 * S, 0.018 * S, 0.010 * S], matStrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Optional Side Tactical Rail & Breacher Strobe Pod (+X Asymmetric Focal Detail)
    if (hasTacticalRail) {
        const railX = L.shroudW * 0.5 + 0.008 * S;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.shroudH * 0.72, 0.036 * S, 0.004 * S, 2, 2.5), 0.12);
        const railMesh = markNamedPart(makeMesh('ram_tactical_rail', railGeo, matDark));
        railMesh.position.set(railX, L.shroudY + L.shroudH * 0.06, L.bodyZ);
        animGroup.add(railMesh);
        railGeo.dispose();

        const toothGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.038 * S, 0.003 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const ty = L.shroudY - L.shroudH * 0.18 + i * (L.shroudH * 0.16);
            const tooth = makeMesh(`ram_rail_tooth_${i + 1}`, toothGeo, matSteel);
            tooth.position.set(railX + 0.008 * S, ty, L.bodyZ);
            animGroup.add(tooth);
        }
        toothGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.096 * S, 0.052 * S, 0.010 * S, 2, 2.55), 0.14);
        const strobePod = markNamedPart(makeMesh('ram_strobe_pod', podGeo, matBody));
        strobePod.position.set(railX + 0.026 * S, L.shroudY + L.shroudH * 0.14, L.bodyZ);
        animGroup.add(strobePod);
        podGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.016 * S, 0.024 * S], [0.016 * S, 0.008 * S], [0, 0.008 * S]
        ], segGrip);
        const bezel = makeMesh('ram_strobe_bezel', bezelGeo, matDark);
        bezel.position.set(railX + 0.026 * S, L.shroudY + L.shroudH * 0.14 + 0.042 * S, L.bodyZ);
        animGroup.add(bezel);
        bezelGeo.dispose();

        const emitterGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
        const emitter = makeMesh('ram_strobe_emitter', emitterGeo, matCore, false);
        emitter.position.set(railX + 0.026 * S, L.shroudY + L.shroudH * 0.14 + 0.054 * S, L.bodyZ);
        animGroup.add(emitter);
        emitterGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        const lens = makeMesh('ram_strobe_lens', lensGeo, matGlass, false);
        lens.scale.set(1, 0.55, 1);
        lens.position.set(railX + 0.026 * S, L.shroudY + L.shroudH * 0.14 + 0.062 * S, L.bodyZ);
        animGroup.add(lens);
        lensGeo.dispose();
    }
    boltGeo.dispose();

    // 9. Crisp Canvas Decals (-X Stencil Plate & -Z Circular Impact Pressure Gauge)
    const stencilMat = makeCanvasDecal('mat_ram_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 18, 42);
            ctx2d.lineTo(i * 44 - 40, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BREACH-04', w * 0.5, h * 0.56, w - 40);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('18.5 KG // TACTICAL', w * 0.5, h * 0.80, w - 40);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('ram_unit_stencil', shroudMesh, stencilMat, [L.shroudD * 0.72, L.shroudH * 0.36], {
        face: '-x', offsetUV: [0, L.shroudH * 0.18], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeMat = makeCanvasDecal('mat_ram_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1B2028';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#FF5252' : glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.40, cy + Math.sin(ang) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + h * 0.28, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('ram_pressure_gauge', gaugeBoss, gaugeMat, [0.066 * S, 0.066 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 10. Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.frontGripY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, actualTipY, L.bodyZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_ram_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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