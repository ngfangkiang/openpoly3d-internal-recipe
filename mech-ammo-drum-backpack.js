// Asset: mech_ammo_drum_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'mech_ammo_drum_backpack',
    name: 'Mech Ammo Drum Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'ammo_feed', 'openable_hatch', 'rotary_drum'],
    sceneTags: ['backpack', 'mech', 'scifi', 'ammo', 'drum', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'hazard_industrial', 'cyber_obsidian'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        drumWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasFeedChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Olive Combat', values: { colorway: 'tactical_olive', strapMode: 'tucked', drumWidth: 1.0, openAmount: 0.0, hasFeedChute: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Recon Drum', values: { colorway: 'tactical_olive', strapMode: 'tucked', drumWidth: 0.85, openAmount: 0.0, hasFeedChute: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Worn', values: { colorway: 'hazard_industrial', strapMode: 'worn', drumWidth: 1.2, openAmount: 0.5, hasFeedChute: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Night Reload', values: { colorway: 'cyber_obsidian', strapMode: 'worn', drumWidth: 1.05, openAmount: 0.75, hasFeedChute: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Service Hatch', values: { colorway: 'hazard_industrial', strapMode: 'tucked', drumWidth: 1.1, openAmount: 1.0, hasFeedChute: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_mech_rotary_cannon', 'tactical_exo_helmet', 'mech_thruster_pack', 'linked_ammo_belt_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'hazard_industrial', 'cyber_obsidian'], 'tactical_olive');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const drumWidth = clamp(options.drumWidth, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasFeedChute = options.hasFeedChute !== undefined ? Boolean(options.hasFeedChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, drumWidth, openAmount, hasFeedChute, nightMode, scale: S });

    const PALETTES = {
        tactical_olive: { primary: '#4B5D4A', frame: '#363C44', steel: '#9AA6B2', brass: '#D4A24C', rubber: '#2B3036', core: '#FF9E2C' },
        hazard_industrial: { primary: '#D99B26', frame: '#333840', steel: '#AEB8C2', brass: '#C98A3A', rubber: '#262A30', core: '#00E5FF' },
        cyber_obsidian: { primary: '#3A414E', frame: '#242830', steel: '#8B98A8', brass: '#B89352', rubber: '#1F2329', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        drumWidth,
        hasFeedChute,
        plateW: 0.28 * S,
        plateH: 0.34 * S,
        plateD: 0.036 * S,
        swayPivotY: 0.11 * S,
        swayPivotZ: 0.042 * S,
        drumW: 0.30 * S * drumWidth,
        rDrum: 0.118 * S,
        rFlange: 0.132 * S,
        rAxle: 0.028 * S,
        rShell: 0.015 * S,
        rCanister: 0.030 * S,
        cheekThick: 0.034 * S,
        drumCenterY: -0.055 * S,
        drumCenterZ: 0.155 * S,
        lowerBoxW: 0.28 * S * drumWidth,
        lowerBoxH: 0.115 * S,
        lowerBoxD: 0.165 * S,
        lowerBoxY: -0.215 * S,
        lowerBoxZ: 0.115 * S,
        lidHingeY: 0.072 * S,
        lidHingeZ: 0.048 * S,
        lidW: 0.285 * S * drumWidth,
        lidD: 0.215 * S,
        slideY: -0.215 * S,
        slideZ: 0.188 * S,
        torsoHalfW: (clr.torsoHalfW || 0.16) * S
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.10, hdrMetalness: 0.25,
        microKind: 'panel_lines', weathering: 'subtle', aoMode: 'warm'
    });
    const matFrame = makeMat('mat_frame_dark', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.28, hdrMetalness: 0.65,
        microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_brass_ammo', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_rubber_strap', 'cloth_accent', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matCore = makeMat('mat_core_glow', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.3,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });

    const decalTelemetry = makeCanvasDecal('decal_ammo_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#14191F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4856';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.core;
        ctx.font = 'bold 54px monospace';
        ctx.fillText('480 RDS', 24, 78, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('30MM AP-I FEED', 24, 122, w - 48);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i < 6 ? pal.core : '#2D3742';
            ctx.fillRect(24 + i * 26, 148, 18, 42);
        }
    }, {
        width: 256, height: 224, roughness: 0.25, metalness: 0.08, transparent: false,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.9 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.9, nightUseAccent: true
    });

    const decalDrumCap = makeCanvasDecal('decal_drum_stencil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B3139';
        ctx.beginPath();
        ctx.arc(cx, cy, cx - 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, cx - 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('30MM', cx, cy - 36, w * 0.65);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('ROTARY', cx, cy + 62, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.frame);
        if (matByName.mat_metal_steel) matByName.mat_metal_steel.color.set(p.steel);
        if (matByName.mat_brass_ammo) matByName.mat_brass_ammo.color.set(p.brass);
        if (matByName.mat_rubber_strap) matByName.mat_rubber_strap.color.set(p.rubber);
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(p.core);
            setDayEmissive(matByName.mat_core_glow, p.core, 0.3);
            setNightEmissive(matByName.mat_core_glow, p.core, 1.5);
        }
    });

    // ---- 1. Back-Mount Spine Plate & Optional Torso-Conformed Harness (animGroup) ----
    const spinePlate = markNamedPart(makeMesh('back_spine_plate', makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, 2.4), matFrame));
    spinePlate.position.set(0, -0.02 * S, L.plateD * 0.5);
    animGroup.add(spinePlate);

    const mountClaspTop = makeMesh('mount_clasp_top', makeRoundedBox(0.16 * S, 0.045 * S, 0.028 * S, 0.008 * S, 2, 2.4), matSteel);
    mountClaspTop.position.set(0, 0.135 * S, 0.028 * S);
    const mountClaspBot = makeMesh('mount_clasp_bot', makeRoundedBox(0.14 * S, 0.042 * S, 0.028 * S, 0.008 * S, 2, 2.4), matSteel);
    mountClaspBot.position.set(0, -0.175 * S, 0.028 * S);
    animGroup.add(mountClaspTop, mountClaspBot);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cushion = makeMesh(`cushion_pad_${tag}`, makeRoundedBox(0.075 * S, 0.24 * S, 0.020 * S, 0.009 * S, 2, 2.5), matRubber);
        cushion.position.set(sgn * 0.088 * S, -0.02 * S, 0.012 * S);
        const hingeKnuckle = makeMesh(`sway_hinge_${tag}`, makeRoundedBox(0.036 * S, 0.046 * S, 0.046 * S, 0.010 * S, 2, 2.4), matSteel);
        hingeKnuckle.position.set(sgn * 0.085 * S, L.swayPivotY, L.swayPivotZ * 0.78);
        animGroup.add(cushion, hingeKnuckle);

        if (strapMode === 'worn') {
            const sx = sgn * Math.min(0.105 * S, L.torsoHalfW * 0.68);
            const strapGeo = makeTorsoConformedStrap(clr, [sx, 0.125 * S, 0.018 * S], [sx, -0.155 * S, 0.018 * S], {
                mode: 'over_shoulder', clearance: 0.012 * S, strapWidth: 0.038 * S, strapThick: 0.011 * S,
                inBackMountSpace: true, zeroOrigin: false
            });
            animGroup.add(makeMesh(`harness_strap_${tag}`, strapGeo, matRubber));
            const anchorBuckle = makeMesh(`strap_buckle_${tag}`, makeRoundedBox(0.050 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4), matBrass);
            anchorBuckle.position.set(sx, 0.125 * S, 0.024 * S);
            animGroup.add(anchorBuckle);
        }
    }

    if (strapMode === 'worn') {
        const crossGeo = makeTorsoConformedStrap(clr, [-0.095 * S, 0.04 * S, 0.018 * S], [0.095 * S, -0.08 * S, 0.018 * S], {
            mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S,
            inBackMountSpace: true, zeroOrigin: false
        });
        animGroup.add(makeMesh('harness_cross_strap', crossGeo, matRubber));
    }

    // ---- 2. Main Articulated Pack Body (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const frameBackWall = markNamedPart(makeMesh('frame_back_wall', makeRoundedBox(L.drumW + L.cheekThick * 1.4, 0.30 * S, 0.046 * S, 0.012 * S, 2, 2.4), matArmor));
    frameBackWall.position.set(0, -0.075 * S, 0.024 * S);
    packSwayPivot.add(frameBackWall);

    const cheekX = L.drumW * 0.5 + L.cheekThick * 0.5 + 0.008 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cheekGeo = makeRecessedPanel(L.cheekThick, 0.24 * S, 0.21 * S, 0.024 * S, 0.010 * S, 0.006 * S, {
            upAxis: sgn < 0 ? '-x' : '+x'
        });
        const cheek = markNamedPart(makeMesh(`exo_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * cheekX, L.drumCenterY, L.drumCenterZ - 0.025 * S);
        packSwayPivot.add(cheek);

        const axleCap = makeMesh(`axle_bearing_${tag}`, makeRoundedBox(0.026 * S, 0.078 * S, 0.078 * S, 0.014 * S, 2, 2.5), matFrame);
        axleCap.position.set(sgn * (cheekX + L.cheekThick * 0.45), L.drumCenterY, L.drumCenterZ);
        packSwayPivot.add(axleCap);

        const handleRail = makeMesh(`carry_handle_${tag}`, makeTaperedTube([
            [sgn * (cheekX + 0.006 * S), 0.055 * S, 0.055 * S],
            [sgn * (cheekX + 0.014 * S), 0.115 * S, 0.085 * S],
            [sgn * (cheekX + 0.014 * S), 0.115 * S, 0.165 * S],
            [sgn * (cheekX + 0.006 * S), 0.055 * S, 0.195 * S]
        ], 0.011 * S, 14, 8), matSteel);
        packSwayPivot.add(handleRail);

        makeStrutBetween(`lower_brace_${tag}`, [sgn * (cheekX - 0.01 * S), L.drumCenterY - 0.095 * S, 0.06 * S], [sgn * (L.lowerBoxW * 0.42), L.lowerBoxY + 0.02 * S, L.lowerBoxZ + 0.04 * S], 0.012 * S, matFrame, { parent: packSwayPivot, embed: 0.018 * S });
    }

    const rearBumper = makeMesh('rear_bumper_bar', makeTaperedTube([
        [-cheekX, L.drumCenterY - 0.04 * S, L.drumCenterZ + 0.05 * S],
        [-cheekX * 0.85, L.drumCenterY - 0.055 * S, L.drumCenterZ + L.rFlange + 0.036 * S],
        [cheekX * 0.85, L.drumCenterY - 0.055 * S, L.drumCenterZ + L.rFlange + 0.036 * S],
        [cheekX, L.drumCenterY - 0.04 * S, L.drumCenterZ + 0.05 * S]
    ], 0.014 * S, 16, 8), matFrame);
    packSwayPivot.add(rearBumper);

    // ---- 3. Lower Auxiliary Power Housing & Prismatic Slide Cassette (pouch_slide_pivot) ----
    const lowerBayGeo = makeRecessedPanel(L.lowerBoxW, L.lowerBoxH, L.lowerBoxD, 0.020 * S, 0.048 * S, 0.008 * S, { upAxis: '+z' });
    const lowerHousing = markNamedPart(makeMesh('lower_power_box', lowerBayGeo, matFrame));
    lowerHousing.position.set(0, L.lowerBoxY, L.lowerBoxZ);
    packSwayPivot.add(lowerHousing);

    const exhaustNozzle = makeMesh('bottom_exhaust_vent', makeRoundedBox(0.11 * S, 0.032 * S, 0.075 * S, 0.008 * S, 2, 2.4), matSteel);
    exhaustNozzle.position.set(0, L.lowerBoxY - L.lowerBoxH * 0.5 - 0.008 * S, L.lowerBoxZ - 0.01 * S);
    packSwayPivot.add(exhaustNozzle);

    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.slideY, L.slideZ], {
        role: 'cassette_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, 0.09 * S] }, slideAxis: [0, 0, 1], defaultOpenRatio: openAmount
    }));
    const pouchSlideOffset = makeOffsetGroup(pouchSlidePivot, 'pouch_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.08 * S] });
    const cassetteBody = makeMesh('aux_cassette_body', makeRoundedBox(L.lowerBoxW - 0.052 * S, L.lowerBoxH - 0.048 * S, 0.085 * S, 0.009 * S, 2, 2.4), matArmor);
    cassetteBody.position.set(0, 0, -0.022 * S);
    const cassettePull = makeMesh('aux_cassette_pull', makeRoundedBox(0.085 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4), matBrass);
    cassettePull.position.set(0, 0, 0.026 * S);
    pouchSlideOffset.add(cassetteBody, cassettePull);

    // ---- 4. Central Energy Drive Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.drumCenterY + 0.048 * S, L.drumCenterZ + L.rFlange + 0.028 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreHousing = makeMesh('core_drive_bezel', makeRoundedBox(0.072 * S, 0.072 * S, 0.032 * S, 0.012 * S, 2, 2.5), matFrame);
    coreHousing.position.set(0, 0, -0.014 * S);
    const coreGem = makeMesh('core_energy_cell', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    const coreLens = makeMesh('core_glass_cover', makeRoundedBox(0.054 * S, 0.054 * S, 0.018 * S, 0.010 * S, 2, 2.5), matGlass, false);
    coreLens.position.set(0, 0, 0.008 * S);
    corePivot.add(coreHousing, coreGem, coreLens);

    // ---- 5. Spinning 30mm Rotary Ammo Drum (drum_rotor_pivot) ----
    const drumRotorPivot = markNamedPart(mountPivotAtLocal('drum_rotor_pivot', packSwayPivot, [0, L.drumCenterY, L.drumCenterZ], {
        role: 'ammo_drum_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfDrum = L.drumW * 0.5;
    const drumProfile = [
        [0, -halfDrum],
        [L.rDrum * 0.88, -halfDrum],
        [L.rDrum, -halfDrum + 0.016 * S],
        [L.rDrum, -halfDrum * 0.42],
        [L.rDrum * 0.90, -halfDrum * 0.36],
        [L.rDrum * 0.90, halfDrum * 0.36],
        [L.rDrum, halfDrum * 0.42],
        [L.rDrum, halfDrum - 0.016 * S],
        [L.rDrum * 0.88, halfDrum],
        [0, halfDrum]
    ];
    const drumBarrel = markNamedPart(makeMesh('ammo_drum_barrel', makeLatheProfile(drumProfile, 24, null, 28), matSteel));
    drumBarrel.rotation.z = -Math.PI * 0.5;
    drumRotorPivot.add(drumBarrel);

    const sprocketPts = makeCogPoints(12, L.rFlange, L.rDrum * 0.93, 0.45);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sprocket = makeMesh(`drum_sprocket_${tag}`, makeBeveledExtrude(sprocketPts, 0.022 * S, 0.004 * S, { axis: 'x' }), matFrame);
        sprocket.position.set(sgn * (halfDrum - 0.016 * S), 0, 0);
        drumRotorPivot.add(sprocket);

        const driveHub = makeMesh(`drum_drive_hub_${tag}`, makeLatheProfile([
            [0, 0], [L.rAxle * 1.45, 0], [L.rAxle * 1.35, 0.018 * S], [L.rAxle * 0.9, 0.024 * S], [0, 0.024 * S]
        ], 16), matBrass);
        driveHub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        driveHub.position.set(sgn * (halfDrum + 0.002 * S), 0, 0);
        drumRotorPivot.add(driveHub);
    }

    const capDecalHost = makeMesh('drum_cap_plate_r', makeLatheProfile([
        [0, 0], [L.rDrum * 0.78, 0], [L.rDrum * 0.76, 0.008 * S], [0, 0.008 * S]
    ], 20), matArmor);
    capDecalHost.rotation.z = -Math.PI * 0.5;
    capDecalHost.position.set(halfDrum + 0.001 * S, 0, 0);
    drumRotorPivot.add(capDecalHost);
    const capDiam = L.rDrum * 1.32;
    mountSurfaceDecal('decal_drum_cap_r', capDecalHost, decalDrumCap, [capDiam, capDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: drumRotorPivot
    });

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const rib = makeMesh(`drum_rib_${i}`, makeRoundedBox(L.drumW * 0.88, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.3), matArmor);
        rib.position.set(0, Math.cos(ang) * (L.rDrum * 0.98), Math.sin(ang) * (L.rDrum * 0.98));
        rib.rotation.x = -ang;
        drumRotorPivot.add(rib);

        const roundAng = ang + Math.PI / 6;
        const shellLen = L.drumW * 0.58;
        const shell = makeMesh(`drum_round_${i}`, makeLatheProfile([
            [0, -shellLen * 0.5], [L.rShell, -shellLen * 0.5], [L.rShell, shellLen * 0.25],
            [L.rShell * 0.65, shellLen * 0.42], [0, shellLen * 0.5]
        ], 10), matBrass);
        shell.rotation.z = -Math.PI * 0.5;
        shell.position.set(0, Math.cos(roundAng) * (L.rDrum * 0.92), Math.sin(roundAng) * (L.rDrum * 0.92));
        drumRotorPivot.add(shell);
    }

    // ---- 6. Hinged Top Reload Hatch (flap_lid_pivot) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'reload_hatch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * (80 * Math.PI / 180), 0, 0] });

    const lidShell = markNamedPart(makeMesh('reload_hatch_shell', makeRoundedBox(L.lidW, 0.036 * S, L.lidD, 0.010 * S, 2, 2.5, 0.92), matArmor));
    lidShell.position.set(0, 0.016 * S, L.lidD * 0.48);
    const lidLiner = makeMesh('reload_hatch_liner', makeRoundedBox(L.lidW - 0.036 * S, 0.014 * S, L.lidD - 0.036 * S, 0.004 * S, 2, 2.3), matFrame);
    lidLiner.position.set(0, -0.004 * S, L.lidD * 0.48);
    const lidGrip = makeMesh('reload_hatch_grip', makeRoundedBox(0.11 * S, 0.020 * S, 0.026 * S, 0.006 * S, 2, 2.4), matBrass);
    lidGrip.position.set(0, 0.038 * S, L.lidD * 0.82);
    flapLidOffset.add(lidShell, lidLiner, lidGrip);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const latch = makeMesh(`hatch_latch_${tag}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
        latch.position.set(sgn * (L.lidW * 0.34), 0.008 * S, L.lidD * 0.96);
        flapLidOffset.add(latch);
    }

    // ---- 7. Asymmetric Hero Details (Telemetry Console + Canister on +X, Feed Chute + Antenna on -X) ----
    const telemetryPod = markNamedPart(makeMesh('telemetry_console_pod', makeRoundedBox(0.056 * S, 0.115 * S, 0.125 * S, 0.010 * S, 2, 2.4), matFrame));
    telemetryPod.position.set(cheekX + L.cheekThick * 0.65, L.drumCenterY + 0.035 * S, L.drumCenterZ - 0.01 * S);
    packSwayPivot.add(telemetryPod);
    mountSurfaceDecal('decal_telemetry_screen', telemetryPod, decalTelemetry, [0.098 * S, 0.088 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: packSwayPivot
    });

    const spareCanister = makeMesh('spare_coolant_canister', makeLatheProfile([
        [0, -0.068 * S], [L.rCanister, -0.068 * S], [L.rCanister, 0.056 * S], [L.rCanister * 0.7, 0.072 * S], [0, 0.072 * S]
    ], 14), matBrass);
    spareCanister.position.set(cheekX + L.cheekThick * 0.52, L.lowerBoxY + 0.015 * S, L.lowerBoxZ + 0.02 * S);
    const canisterClamp = makeMesh('canister_clamp_band', makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.006 * S, 2, 2.4), matFrame);
    canisterClamp.position.set(cheekX + L.cheekThick * 0.48, L.lowerBoxY + 0.015 * S, L.lowerBoxZ + 0.02 * S);
    packSwayPivot.add(spareCanister, canisterClamp);

    const statusLed = makeMesh('telemetry_status_led', makeRoundedBox(0.020 * S, 0.020 * S, 0.016 * S, 0.006 * S, 2, 2.5), matCore, false);
    statusLed.position.set(cheekX + L.cheekThick * 0.72, L.drumCenterY + 0.098 * S, L.drumCenterZ - 0.045 * S);
    packSwayPivot.add(statusLed);

    let feedPortPos = [-cheekX - 0.028 * S, L.drumCenterY - 0.03 * S, L.drumCenterZ + 0.02 * S];
    if (hasFeedChute) {
        const chuteGroup = makeGroup('ammo_feed_chute_group');
        const chutePts = [
            [-cheekX - 0.012 * S, L.drumCenterY + 0.01 * S, L.drumCenterZ + 0.01 * S],
            [-cheekX - 0.072 * S, L.drumCenterY - 0.03 * S, L.drumCenterZ + 0.04 * S],
            [-cheekX - 0.095 * S, L.drumCenterY - 0.13 * S, L.drumCenterZ - 0.02 * S],
            [-cheekX - 0.088 * S, L.drumCenterY - 0.19 * S, L.drumCenterZ - 0.08 * S]
        ];
        chuteGroup.add(markNamedPart(makeMesh('feed_chute_guide', makeTaperedTube(chutePts, [0.036 * S, 0.034 * S, 0.032 * S, 0.030 * S], 16, 8, { profile: 'rect', aspect: 0.58 }), matFrame)));

        for (let k = 0; k < 5; k++) {
            const t = (k + 0.5) / 5;
            const bx = -cheekX - (0.045 + t * 0.048) * S;
            const by = L.drumCenterY - (0.01 + t * 0.16) * S;
            const bz = L.drumCenterZ + (0.03 - t * 0.09) * S;
            const linkPlate = makeMesh(`ammo_belt_link_${k}`, makeRoundedBox(0.052 * S, 0.020 * S, 0.056 * S, 0.005 * S, 2, 2.3), matSteel);
            linkPlate.position.set(bx, by, bz);
            linkPlate.rotation.set(0.35, 0.15, -0.22);
            const brassTip = makeMesh(`ammo_belt_round_${k}`, makeRoundedBox(0.064 * S, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
            brassTip.position.set(bx, by, bz + 0.012 * S);
            brassTip.rotation.set(0.35, 0.15, -0.22);
            chuteGroup.add(linkPlate, brassTip);
        }

        const antennaBase = makeMesh('comms_antenna_base', makeRoundedBox(0.034 * S, 0.042 * S, 0.034 * S, 0.008 * S, 2, 2.4), matFrame);
        antennaBase.position.set(-cheekX - 0.018 * S, 0.072 * S, 0.068 * S);
        const antennaWhip = makeMesh('comms_antenna_mast', makeTaperedTube([
            [-cheekX - 0.018 * S, 0.088 * S, 0.068 * S],
            [-cheekX - 0.030 * S, 0.235 * S, 0.052 * S],
            [-cheekX - 0.038 * S, 0.345 * S, 0.040 * S]
        ], [0.008 * S, 0.005 * S, 0.003 * S], 10, 6), matSteel);
        const antennaTip = makeMesh('comms_antenna_beacon', makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matCore, false);
        antennaTip.position.set(-cheekX - 0.038 * S, 0.348 * S, 0.040 * S);
        chuteGroup.add(antennaBase, antennaWhip, antennaTip);

        packSwayPivot.add(chuteGroup);
        feedPortPos = [-cheekX - 0.088 * S, L.drumCenterY - 0.19 * S, L.drumCenterZ - 0.08 * S];
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('feed_port', packSwayPivot, feedPortPos, [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port', 'projectile'] });
    addSocket('top_stack', flapLidOffset, [0, 0.042 * S, L.lidD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('thruster_fx', packSwayPivot, [0, L.lowerBoxY - L.lowerBoxH * 0.5 - 0.024 * S, L.lowerBoxZ - 0.01 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });

    addCollider({
        name: 'col_back_mount', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, L.plateD * 0.5],
        halfExtents: [L.plateW * 0.52, L.plateH * 0.52, L.plateD * 0.6], layer: 'equipment'
    });
    addCollider({
        name: 'col_ammo_drum', type: 'box', parentNode: packSwayPivot,
        center: [0, L.drumCenterY, L.drumCenterZ],
        halfExtents: [cheekX + L.cheekThick * 0.7, L.rFlange * 1.08, L.rFlange * 1.08], layer: 'equipment'
    });
    addCollider({
        name: 'col_lower_bay', type: 'box', parentNode: packSwayPivot,
        center: [0, L.lowerBoxY, L.lowerBoxZ],
        halfExtents: [L.lowerBoxW * 0.54, L.lowerBoxH * 0.55, L.lowerBoxD * 0.55], layer: 'equipment'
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