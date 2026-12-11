// Asset: bone_spike_armor_plate | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Sculpted dorsal bone carapace armor with tiered curved spikes, hinged rune bay & torso-conformed straps

export const meta = {
    id: 'bone_spike_armor_plate',
    name: 'Bone Spike Armor Plate',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'hinged_carapace', 'modular_spikes'],
    sceneTags: ['armor', 'bone', 'spike', 'wearable', 'back_mount', 'orc', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_raider', options: ['ivory_raider', 'charred_obsidian', 'frost_mammoth'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        spikeTier: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warlord Bone Carapace', values: { colorway: 'ivory_raider', pauldronsTier: 2, strapMode: 'worn', spikeTier: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Ridge Plate', values: { colorway: 'ivory_raider', pauldronsTier: 1, strapMode: 'tucked', spikeTier: 1, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Frost Mammoth Bulwark', values: { colorway: 'frost_mammoth', pauldronsTier: 3, strapMode: 'worn', spikeTier: 3, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Ember Core', values: { colorway: 'charred_obsidian', pauldronsTier: 2, strapMode: 'worn', spikeTier: 2, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Charred Raider Shell', values: { colorway: 'charred_obsidian', pauldronsTier: 1, strapMode: 'tucked', spikeTier: 2, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bone_horned_helm', 'ribcage_kite_shield', 'fang_cleaver_axe', 'orc_warlord_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeCurvedPatch,
        makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_raider', 'charred_obsidian', 'frost_mammoth'], 'ivory_raider');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const spikeTier = clampInt(options.spikeTier, 1, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, strapMode, spikeTier, openAmount, nightMode, scale: S });

    const PALETTES = {
        ivory_raider: { bone: '#E6DAC3', spike: '#C8B594', leather: '#5A3A22', iron: '#3A414A', brass: '#D4A24C', core: '#FF9E2C', decal: '#4E311E' },
        charred_obsidian: { bone: '#524943', spike: '#35302E', leather: '#2B221E', iron: '#282C33', brass: '#B87333', core: '#FF3B6B', decal: '#1B1715' },
        frost_mammoth: { bone: '#DCE6EE', spike: '#A8C0D4', leather: '#3B4859', iron: '#566475', brass: '#9AB8CE', core: '#00E5FF', decal: '#2C3D52' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_raider;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        padW: 0.30 * S,
        padH: 0.36 * S,
        padD: 0.024 * S,
        backClearZ: Math.max(0.026 * S, (clr.backClearZ || 0.026) * S),
        chassisW: (0.34 + (pauldronsTier - 1) * 0.022) * S,
        chassisH: 0.42 * S,
        chassisD: 0.088 * S,
        swayY: 0.14 * S,
        swayZ: Math.max(0.032 * S, (clr.backClearZ || 0.026) * S + 0.008 * S),
        plateW: (0.32 + (pauldronsTier - 1) * 0.02) * S,
        plateH: 0.36 * S,
        plateThick: 0.026 * S,
        rSpikeBase: 0.024 * S,
        rHornBase: 0.032 * S,
        rCore: 0.044 * S,
        rRivet: 0.010 * S,
        rTube: 0.026 * S,
        torsoHalfW: (clr.torsoHalfW || 0.21) * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.22) * S
    });

    const matBone = makeMat('mat_bone_plate', 'primary_surface', {
        color: pal.bone, roughness: 0.62, metalness: 0.04,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matSpike = makeMat('mat_bone_spike', 'secondary_trim', {
        color: pal.spike, roughness: 0.48, metalness: 0.06,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_backing', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', aoMode: 'cool'
    });
    const matBrass = makeMat('mat_brass_studs', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90,
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTribalDecal = makeCanvasDecal('mat_tribal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.decal;
        ctx.fillStyle = pal.decal;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = w * 0.036;

        ctx.beginPath();
        ctx.moveTo(cx, h * 0.12);
        ctx.lineTo(cx + w * 0.26, cy - h * 0.04);
        ctx.lineTo(cx, h * 0.88);
        ctx.lineTo(cx - w * 0.26, cy - h * 0.04);
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = w * 0.024;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.14, h * 0.28);
            ctx.lineTo(cx + sgn * w * 0.38, h * 0.20);
            ctx.lineTo(cx + sgn * w * 0.30, h * 0.44);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.12, h * 0.62);
            ctx.lineTo(cx + sgn * w * 0.32, h * 0.72);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.72, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_raider;
        if (matByName.mat_bone_plate) matByName.mat_bone_plate.color.set(p.bone);
        if (matByName.mat_bone_spike) matByName.mat_bone_spike.color.set(p.spike);
        if (matByName.mat_leather_backing) matByName.mat_leather_backing.color.set(p.leather);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_studs) matByName.mat_brass_studs.color.set(p.brass);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.22);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.45);
        }
    });

    // ---- 1. Back-Mount Cushion & Torso Harness (on animGroup, mounting face at z = 0 facing -Z) ----
    const backMountPad = markNamedPart(makeMesh(
        'back_mount_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.008 * S, 2, 2.4),
        matLeather
    ));
    backMountPad.position.set(0, 0, L.padD * 0.5);
    animGroup.add(backMountPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const spineRail = makeMesh(
            `back_iron_rail_${sideTag}`,
            makeRoundedBox(0.026 * S, L.padH * 0.88, 0.020 * S, 0.005 * S, 2, 2.3),
            matIron
        );
        spineRail.position.set(sgn * L.padW * 0.32, 0, L.padD + 0.004 * S);
        animGroup.add(spineRail);

        const topLug = makeMesh(
            `mount_anchor_top_${sideTag}`,
            makeRoundedBox(0.036 * S, 0.034 * S, 0.026 * S, 0.007 * S, 2, 2.4),
            matIron
        );
        topLug.position.set(sgn * L.padW * 0.36, L.padH * 0.38, L.padD * 0.55);
        animGroup.add(topLug);

        const botLug = makeMesh(
            `mount_anchor_bot_${sideTag}`,
            makeRoundedBox(0.034 * S, 0.030 * S, 0.024 * S, 0.006 * S, 2, 2.4),
            matIron
        );
        botLug.position.set(sgn * L.padW * 0.36, -L.padH * 0.36, L.padD * 0.55);
        animGroup.add(botLug);
    }

    if (strapMode === 'worn') {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const startAnchor = [sgn * L.padW * 0.36, L.padH * 0.38, L.padD * 0.45];
            const endAnchor = [sgn * L.padW * 0.36, -L.padH * 0.36, L.padD * 0.45];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.036 * S,
                strapThick: 0.011 * S,
                inBackMountSpace: true
            });
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${sideTag}`, strapGeo, matLeather)));

            const buckle = makeMesh(
                `shoulder_buckle_${sideTag}`,
                makeRoundedBox(0.044 * S, 0.030 * S, 0.018 * S, 0.005 * S, 2, 2.3),
                matBrass
            );
            buckle.position.set(sgn * L.padW * 0.36, L.padH * 0.32, L.padD * 0.72);
            animGroup.add(buckle);
        }

        const crossGeo = makeTorsoConformedStrap(
            clr,
            [-L.padW * 0.36, L.padH * 0.32, L.padD * 0.42],
            [L.padW * 0.36, -L.padH * 0.32, L.padD * 0.42],
            { mode: 'cross_chest', strapWidth: 0.030 * S, strapThick: 0.010 * S, inBackMountSpace: true }
        );
        animGroup.add(markNamedPart(makeMesh('chest_bandolier_strap', crossGeo, matLeather)));
    } else {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const tuckedTab = makeMesh(
                `tucked_strap_tab_${sideTag}`,
                makeRoundedBox(0.034 * S, 0.090 * S, 0.012 * S, 0.004 * S, 2, 2.3),
                matLeather
            );
            tuckedTab.position.set(sgn * L.padW * 0.36, L.padH * 0.24, L.padD * 0.82);
            animGroup.add(tuckedTab);
        }
    }

    // ---- 2. Articulated Main Armor Carapace (pack_sway_pivot with strict -4 deg X cap) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayY, L.swayZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const chassisCenterY = -L.swayY;
    const chassisCenterZ = L.chassisD * 0.5;
    const armorChassis = markNamedPart(makeMesh(
        'armor_chassis_housing',
        makeRecessedPanel(L.chassisW, L.chassisH, L.chassisD, 0.044 * S, 0.046 * S, 0.012 * S, { face: '+z' }),
        matIron
    ));
    armorChassis.position.set(0, chassisCenterY, chassisCenterZ);
    packSwayPivot.add(armorChassis);

    const innerLiner = makeMesh(
        'ward_bay_liner',
        makeRoundedBox(L.chassisW - 0.092 * S, L.chassisH - 0.092 * S, 0.014 * S, 0.004 * S, 2, 2.2),
        matLeather
    );
    innerLiner.position.set(0, chassisCenterY, chassisCenterZ - L.chassisD * 0.5 + 0.044 * S);
    packSwayPivot.add(innerLiner);

    // ---- 3. Recessed Energy/Rune Ward Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, chassisCenterY, chassisCenterZ + 0.006 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystal = makeMesh('ward_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreCrystal.scale.set(0.85, 1.15, 0.65);
    corePivot.add(coreCrystal);

    const coreBezel = makeMesh(
        'ward_core_bezel',
        makeLatheProfile([
            [0, -0.014 * S],
            [L.rCore * 1.32, -0.014 * S],
            [L.rCore * 1.42, 0.0],
            [L.rCore * 1.24, 0.012 * S],
            [0, 0.012 * S]
        ], 12),
        matBrass
    );
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, chassisCenterY, chassisCenterZ - 0.008 * S);
    packSwayPivot.add(coreBezel);

    // ---- 4. Sculpted Layered Flank Rib Plates & Upper Collar Gorget ----
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const flankRib = markNamedPart(makeMesh(
            `flank_rib_plate_${sideTag}`,
            makeCurvedPatch(0.11 * S, 0.28 * S, 0.022 * S, 0.9, 0.35, { segX: 8, segY: 8, oval: 0.35 }),
            matBone
        ));
        flankRib.position.set(sgn * (L.chassisW * 0.49), chassisCenterY - 0.01 * S, chassisCenterZ + 0.006 * S);
        flankRib.rotation.set(0, sgn * 0.72, -sgn * 0.08);
        packSwayPivot.add(flankRib);

        const flankClamp = makeMesh(
            `flank_iron_clamp_${sideTag}`,
            makeRoundedBox(0.036 * S, 0.048 * S, 0.030 * S, 0.007 * S, 2, 2.3),
            matIron
        );
        flankClamp.position.set(sgn * (L.chassisW * 0.47), chassisCenterY + 0.06 * S, chassisCenterZ + 0.016 * S);
        flankClamp.rotation.y = sgn * 0.55;
        packSwayPivot.add(flankClamp);
    }

    const lowerSacrum = markNamedPart(makeMesh(
        'lower_sacrum_plate',
        makeCurvedPatch(L.chassisW * 0.84, 0.13 * S, 0.024 * S, 0.55, 0.45, { segX: 10, segY: 6, oval: 0.42 }),
        matBone
    ));
    lowerSacrum.position.set(0, chassisCenterY - L.chassisH * 0.46, chassisCenterZ + 0.018 * S);
    lowerSacrum.rotation.x = 0.22;
    packSwayPivot.add(lowerSacrum);

    const collarArchPts = [
        [-L.chassisW * 0.46, chassisCenterY + L.chassisH * 0.42, chassisCenterZ - 0.008 * S],
        [-L.chassisW * 0.26, chassisCenterY + L.chassisH * 0.54, chassisCenterZ + 0.012 * S],
        [0, chassisCenterY + L.chassisH * 0.58, chassisCenterZ + 0.022 * S],
        [L.chassisW * 0.26, chassisCenterY + L.chassisH * 0.54, chassisCenterZ + 0.012 * S],
        [L.chassisW * 0.46, chassisCenterY + L.chassisH * 0.42, chassisCenterZ - 0.008 * S]
    ];
    const upperCollar = markNamedPart(makeMesh(
        'upper_collar_gorget',
        makeTaperedTube(collarArchPts, [0.022 * S, 0.030 * S, 0.034 * S, 0.030 * S, 0.022 * S], 14, 8, { profile: 'd_trim' }),
        matBone
    ));
    packSwayPivot.add(upperCollar);

    // ---- 5. Hinged Outer Bone Carapace Lid (flap_lid_pivot + makeOffsetGroup) ----
    const lidHingeY = chassisCenterY + L.chassisH * 0.46;
    const lidHingeZ = chassisCenterZ + L.chassisD * 0.44;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, lidHingeY, lidHingeZ], {
        role: 'carapace_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-95, 0] },
        defaultOpenRatio: openAmount
    }));

    const hingeKnuckle = makeMesh(
        'carapace_hinge_bar',
        makeRoundedBox(L.chassisW * 0.52, 0.028 * S, 0.028 * S, 0.008 * S, 2, 2.4),
        matIron
    );
    flapLidPivot.add(hingeKnuckle);

    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', {
        rot: [-openAmount * (Math.PI * 0.48), 0, 0]
    });

    const hw = L.plateW * 0.5;
    const hh = L.plateH * 0.5;
    const carapacePts = [
        [-hw * 0.62, hh * 0.94],
        [hw * 0.62, hh * 0.94],
        [hw * 0.98, hh * 0.34],
        [hw * 0.84, -hh * 0.48],
        [hw * 0.36, -hh * 0.96],
        [0, -hh * 1.04],
        [-hw * 0.36, -hh * 0.96],
        [-hw * 0.84, -hh * 0.48],
        [-hw * 0.98, hh * 0.34]
    ];
    const dorsalPlate = markNamedPart(makeMesh(
        'dorsal_carapace_plate',
        makeBeveledExtrude(carapacePts, L.plateThick, 0.008 * S, { cornerRadius: 0.018 * S, bevelSegments: 2 }),
        matBone
    ));
    dorsalPlate.position.set(0, -L.plateH * 0.48, L.plateThick * 0.5 + 0.006 * S);
    flapLidOffset.add(dorsalPlate);

    const dorsalSpine = makeMesh(
        'dorsal_iron_spine',
        makeRoundedBox(0.056 * S, L.plateH * 0.88, 0.020 * S, 0.006 * S, 2, 2.4),
        matIron
    );
    dorsalSpine.position.set(0, -L.plateH * 0.48, L.plateThick + 0.012 * S);
    flapLidOffset.add(dorsalSpine);

    for (let i = 0; i < 4; i++) {
        const ry = -L.plateH * (0.14 + i * 0.22);
        const rivet = makeMesh(
            `spine_rivet_${i + 1}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.009 * S], [0, 0.012 * S]], 8),
            matBrass
        );
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(0, ry, L.plateThick + 0.020 * S);
        flapLidOffset.add(rivet);
    }

    mountSurfaceDecal('dorsal_tribal_decal', dorsalPlate, matTribalDecal, [L.plateW * 0.56, L.plateH * 0.56], {
        face: '+z',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        offsetUV: [0, 0.01 * S]
    });

    // ---- 6. Tiered Curved Bone Spikes (Primary Hero Silhouette) ----
    const centerSpikeSpecs = [
        { name: 'spike_center_top', y: -L.plateH * 0.20, len: 0.145 * S, upY: 0.075 * S, r: L.rSpikeBase * 1.15 },
        { name: 'spike_center_mid', y: -L.plateH * 0.48, len: 0.175 * S, upY: 0.055 * S, r: L.rSpikeBase * 1.25 },
        { name: 'spike_center_low', y: -L.plateH * 0.76, len: 0.120 * S, upY: 0.025 * S, r: L.rSpikeBase * 0.95 }
    ];
    for (const sp of centerSpikeSpecs) {
        const jitterX = (rand() - 0.5) * 0.010 * S;
        const baseZ = L.plateThick + 0.006 * S;
        const pts = [
            [0, sp.y, baseZ - 0.010 * S],
            [jitterX * 0.5, sp.y + sp.upY * 0.45, baseZ + sp.len * 0.52],
            [jitterX, sp.y + sp.upY, baseZ + sp.len]
        ];
        flapLidOffset.add(markNamedPart(makeMesh(
            sp.name,
            makeTaperedTube(pts, [sp.r, sp.r * 0.54, 0.003 * S], 10, 8),
            matSpike
        )));

        const collar = makeMesh(
            `${sp.name}_collar`,
            makeLatheProfile([[0, -0.006 * S], [sp.r * 1.34, -0.006 * S], [sp.r * 1.20, 0.016 * S], [0, 0.016 * S]], 10),
            matIron
        );
        collar.rotation.x = Math.PI * 0.5 - Math.atan2(sp.upY * 0.45, sp.len * 0.52);
        collar.position.set(0, sp.y, baseZ + 0.008 * S);
        flapLidOffset.add(collar);
    }

    if (spikeTier >= 2) {
        const flankRows = [
            { tag: 'upper', y: -L.plateH * 0.26, xOff: L.plateW * 0.34, len: 0.135 * S, outX: 0.068 * S, upY: 0.062 * S, r: L.rSpikeBase * 0.95 },
            { tag: 'lower', y: -L.plateH * 0.64, xOff: L.plateW * 0.28, len: 0.110 * S, outX: 0.056 * S, upY: 0.022 * S, r: L.rSpikeBase * 0.82 }
        ];
        for (const row of flankRows) {
            for (const [idx, sgn] of [-1, 1].entries()) {
                const sideTag = idx === 0 ? 'l' : 'r';
                const bx = sgn * row.xOff;
                const bz = L.plateThick + 0.002 * S;
                const pts = [
                    [bx, row.y, bz - 0.010 * S],
                    [bx + sgn * row.outX * 0.52, row.y + row.upY * 0.48, bz + row.len * 0.55],
                    [bx + sgn * row.outX, row.y + row.upY, bz + row.len]
                ];
                flapLidOffset.add(markNamedPart(makeMesh(
                    `spike_flank_${row.tag}_${sideTag}`,
                    makeTaperedTube(pts, [row.r, row.r * 0.52, 0.003 * S], 10, 8),
                    matSpike
                )));

                const ring = makeMesh(
                    `spike_flank_ring_${row.tag}_${sideTag}`,
                    makeRoundedBox(row.r * 2.3, row.r * 2.3, 0.018 * S, 0.005 * S, 2, 2.3),
                    matBrass
                );
                ring.position.set(bx + sgn * 0.004 * S, row.y, bz + 0.008 * S);
                ring.rotation.y = sgn * 0.36;
                flapLidOffset.add(ring);
            }
        }
    }

    if (spikeTier >= 3) {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'l' : 'r';
            const hx = sgn * (L.chassisW * 0.36);
            const hy = chassisCenterY + L.chassisH * 0.48;
            const hz = chassisCenterZ + 0.010 * S;
            const hornPts = [
                [hx, hy - 0.012 * S, hz],
                [hx + sgn * 0.068 * S, hy + 0.088 * S, hz + 0.036 * S],
                [hx + sgn * 0.132 * S, hy + 0.185 * S, hz + 0.082 * S],
                [hx + sgn * 0.110 * S, hy + 0.255 * S, hz + 0.112 * S]
            ];
            packSwayPivot.add(markNamedPart(makeMesh(
                `crown_horn_${sideTag}`,
                makeTaperedTube(hornPts, [L.rHornBase, L.rHornBase * 0.72, L.rHornBase * 0.40, 0.004 * S], 14, 8),
                matSpike
            )));

            const hornWrap = makeMesh(
                `crown_horn_wrap_${sideTag}`,
                makeLatheProfile([
                    [0, -0.010 * S],
                    [L.rHornBase * 1.24, -0.010 * S],
                    [L.rHornBase * 1.18, 0.024 * S],
                    [0, 0.024 * S]
                ], 10),
                matIron
            );
            hornWrap.position.set(hx + sgn * 0.012 * S, hy + 0.010 * S, hz + 0.006 * S);
            hornWrap.rotation.set(0.32, 0, -sgn * 0.58);
            packSwayPivot.add(hornWrap);

            const fx = sgn * (L.chassisW * 0.46);
            const fy = chassisCenterY - L.chassisH * 0.24;
            const fz = chassisCenterZ + 0.014 * S;
            const fangPts = [
                [fx - sgn * 0.012 * S, fy, fz - 0.008 * S],
                [fx + sgn * 0.056 * S, fy - 0.024 * S, fz + 0.036 * S],
                [fx + sgn * 0.095 * S, fy - 0.064 * S, fz + 0.068 * S]
            ];
            packSwayPivot.add(makeMesh(
                `flank_fang_spur_${sideTag}`,
                makeTaperedTube(fangPts, [0.018 * S, 0.011 * S, 0.003 * S], 8, 6),
                matSpike
            ));
        }
    }

    // ---- 7. Hero Asymmetry: Left Fang Trophy Charm & Right Carved Bone Totem Tube ----
    const trophyRing = makeMesh(
        'trophy_brass_ring',
        makeLatheProfile([[0, -0.004 * S], [0.018 * S, -0.004 * S], [0.018 * S, 0.004 * S], [0, 0.004 * S]], 10),
        matBrass
    );
    trophyRing.position.set(-L.chassisW * 0.46, chassisCenterY + 0.02 * S, chassisCenterZ + 0.030 * S);
    trophyRing.rotation.y = 0.65;
    packSwayPivot.add(trophyRing);

    const trophyFang = markNamedPart(makeMesh(
        'trophy_fang_charm',
        makeTaperedTube([
            [-L.chassisW * 0.46, chassisCenterY + 0.015 * S, chassisCenterZ + 0.030 * S],
            [-L.chassisW * 0.49, chassisCenterY - 0.032 * S, chassisCenterZ + 0.044 * S],
            [-L.chassisW * 0.47, chassisCenterY - 0.078 * S, chassisCenterZ + 0.036 * S]
        ], [0.013 * S, 0.009 * S, 0.002 * S], 8, 6),
        matBone
    ));
    packSwayPivot.add(trophyFang);

    const totemTube = markNamedPart(makeMesh(
        'bone_totem_tube',
        makeLatheProfile([
            [0, -0.072 * S],
            [L.rTube * 0.88, -0.072 * S],
            [L.rTube, -0.056 * S],
            [L.rTube * 0.92, 0.0],
            [L.rTube, 0.056 * S],
            [L.rTube * 0.88, 0.072 * S],
            [0, 0.072 * S]
        ], 10),
        matBone
    ));
    totemTube.position.set(L.chassisW * 0.48, chassisCenterY - 0.04 * S, chassisCenterZ + 0.024 * S);
    totemTube.rotation.set(0.14, -0.45, -0.26);
    packSwayPivot.add(totemTube);

    for (const [idx, yOff] of [-0.032 * S, 0.032 * S].entries()) {
        const band = makeMesh(
            `totem_leather_band_${idx + 1}`,
            makeRoundedBox(L.rTube * 2.25, 0.016 * S, L.rTube * 2.25, 0.004 * S, 2, 2.3),
            matLeather
        );
        band.position.set(L.chassisW * 0.48 - yOff * 0.24, chassisCenterY - 0.04 * S + yOff, chassisCenterZ + 0.024 * S);
        band.rotation.set(0.14, -0.45, -0.26);
        packSwayPivot.add(band);
    }

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('trophy_slot', packSwayPivot, [-L.chassisW * 0.48, chassisCenterY + 0.04 * S, chassisCenterZ + 0.036 * S], [0, -Math.PI * 0.25, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_back_mount_pad',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0, L.padD * 0.5],
        halfExtents: [L.padW * 0.5, L.padH * 0.5, L.padD * 0.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_bone_carapace',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, chassisCenterY, chassisCenterZ + 0.06 * S],
        halfExtents: [L.chassisW * 0.56, L.chassisH * 0.54, (L.chassisD + 0.14 * S) * 0.5],
        layer: 'equipment'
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