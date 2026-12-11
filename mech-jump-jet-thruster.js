// Asset: mech_jump_jet_thruster | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy back-mounted mech jump jet thruster pack with prismatic dorsal radiator vent,
// spinning fusion core, twin gimbaled De Laval nozzles, and optional torso-conformed harness straps.

export const meta = {
    id: 'mech_jump_jet_thruster',
    name: 'Mech Jump Jet Thruster',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'thruster_boost', 'prismatic_vent'],
    sceneTags: ['mech', 'jump_jet', 'thruster', 'jetpack', 'scifi', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'hazard_amber', 'stealth_obsidian', 'orbital_white'] },
        strapMode: { type: 'select', group: 'structure', default: 'tucked', options: ['tucked', 'worn'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Boost', values: { colorway: 'vanguard_cobalt', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.2, hasStabilizerFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Orbital Compact', values: { colorway: 'orbital_white', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasStabilizerFins: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Overdrive', values: { colorway: 'hazard_amber', strapMode: 'worn', pauldronsTier: 3, openAmount: 1.0, hasStabilizerFins: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Stealth Afterburn', values: { colorway: 'stealth_obsidian', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.8, hasStabilizerFins: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Harness Rig', values: { colorway: 'hazard_amber', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.4, hasStabilizerFins: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['scifi_trooper_helmet', 'mech_plasma_rifle', 'thruster_plume_vfx', 'tactical_mech_pauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'hazard_amber', 'stealth_obsidian', 'orbital_white'], 'vanguard_cobalt');
    const strapMode = pick(options.strapMode, ['tucked', 'worn'], 'tucked');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasStabilizerFins, nightMode, scale: S });

    const PALETTES = {
        vanguard_cobalt: { primary: '#2F6FD6', trim: '#3A414A', metal: '#B8C4D0', accent: '#00E5FF', stripe: '#D4A24C' },
        hazard_amber: { primary: '#D98A2B', trim: '#343A42', metal: '#C6B07B', accent: '#FF9E2C', stripe: '#2A2E35' },
        stealth_obsidian: { primary: '#3E4550', trim: '#252A31', metal: '#8D99A6', accent: '#FF3B6B', stripe: '#525964' },
        orbital_white: { primary: '#E7EEF5', trim: '#47505C', metal: '#D4A24C', accent: '#00E5FF', stripe: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        backClearZ: Math.max(0.032 * S, (clr.backClearZ ?? 0.036) * S),
        mountW: 0.24 * S,
        mountH: 0.30 * S,
        mountThick: 0.032 * S,
        packPivotY: 0.075 * S,
        packPivotZ: Math.max(0.040 * S, (clr.backClearZ ?? 0.036) * S + 0.012 * S),
        bodyW: 0.30 * S,
        bodyH: 0.36 * S,
        bodyD: 0.16 * S,
        bodyCenterY: -0.065 * S,
        bodyCenterZ: 0.092 * S,
        podSpanX: (0.195 + (pauldronsTier - 1) * 0.018) * S,
        podY: -0.025 * S,
        podZ: 0.105 * S,
        rTank: 0.064 * S,
        tankH: 0.27 * S,
        nozzlePivotY: -0.175 * S,
        nozzlePivotZ: 0.105 * S,
        rNozzleTop: 0.048 * S,
        rNozzleThroat: 0.034 * S,
        rNozzleExit: 0.072 * S,
        nozzleLen: 0.155 * S,
        ventBaseY: 0.115 * S,
        ventBaseZ: 0.088 * S,
        ventW: 0.21 * S,
        ventH: 0.072 * S,
        ventD: 0.115 * S,
        ventMaxSlide: 0.088 * S,
        coreY: -0.055 * S,
        coreZ: 0.172 * S,
        rCore: 0.054 * S,
        rPipe: 0.014 * S,
        torsoHalfW: (clr.torsoHalfW ?? 0.18) * S,
        shoulderBridgeY: (clr.shoulderBridgeY ?? 0.16) * S
    });

    const matPrimary = makeMat('mat_jet_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_jet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.72, microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_jet_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_jet_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.46, metalness: 0.22, hdrMetalness: 0.48
    });
    const matRubber = makeMat('mat_jet_rubber', 'cloth_accent', {
        color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_jet_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_jet_core', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_jet_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 38, 0.88)';
        ctx.fillRect(18, 22, w - 36, h - 44);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(26, 30, w - 52, h - 60);
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            const x0 = 44 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 46);
            ctx.lineTo(x0 + 34, 46);
            ctx.lineTo(x0 + 18, 76);
            ctx.lineTo(x0 - 16, 76);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('JP-09', w * 0.5, h * 0.48, w - 90);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('THRUST VECTORING', w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.10 });

    const decalGauge = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 6 ? '#FF3B6B' : '#00E5FF';
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.56, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        if (matByName.mat_jet_primary) matByName.mat_jet_primary.color.set(p.primary);
        if (matByName.mat_jet_trim) matByName.mat_jet_trim.color.set(p.trim);
        if (matByName.mat_jet_hardware) matByName.mat_jet_hardware.color.set(p.metal);
        if (matByName.mat_jet_stripe) matByName.mat_jet_stripe.color.set(p.stripe);
        if (matByName.mat_jet_core) {
            matByName.mat_jet_core.color.set(p.accent);
            setDayEmissive(matByName.mat_jet_core, p.accent, 0.35);
            setNightEmissive(matByName.mat_jet_core, p.accent, 1.55);
        }
    });

    // ---- 1. Back-Mount Docking Frame (animGroup, mounting face at z = 0 facing -Z) ----
    const mountPlate = markNamedPart(makeMesh(
        'back_mount_dock_plate',
        makeRoundedBox(L.mountW, L.mountH, L.mountThick, 0.012 * S, 2, 2.4),
        matTrim
    ));
    mountPlate.position.set(0, 0, L.mountThick * 0.5);
    animGroup.add(mountPlate);

    for (const [idx, yPos] of [0.095 * S, -0.095 * S].entries()) {
        const pad = makeMesh(
            `shock_cushion_${idx + 1}`,
            makeRoundedBox(L.mountW * 0.86, 0.055 * S, 0.016 * S, 0.006 * S, 2, 2.3),
            matRubber
        );
        pad.position.set(0, yPos, 0.008 * S);
        animGroup.add(pad);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const lug = makeMesh(
            `dock_clamp_lug_${side}`,
            makeRoundedBox(0.036 * S, 0.072 * S, 0.044 * S, 0.008 * S, 2, 2.4),
            matHardware
        );
        lug.position.set(sgn * (L.mountW * 0.42), L.packPivotY, L.mountThick + 0.008 * S);
        animGroup.add(lug);
    }

    if (strapMode === 'worn') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const startAnchor = [sgn * (L.mountW * 0.38), L.mountH * 0.42, 0.014 * S];
            const endAnchor = [sgn * (L.mountW * 0.36), -L.mountH * 0.40, 0.014 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.038 * S,
                strapThick: 0.011 * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matRubber));
            animGroup.add(strapMesh);

            const buckle = makeMesh(
                `harness_buckle_${side}`,
                makeRoundedBox(0.046 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.4),
                matHardware
            );
            buckle.position.set(sgn * (L.mountW * 0.38), L.mountH * 0.42, 0.024 * S);
            animGroup.add(buckle);
        }
    }

    // ---- 2. Main Pack Sway Pivot (Zeroed Rest Pose, strict -4 deg X cap prevents back clipping) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packPivotY, L.packPivotZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const chassisBridge = makeMesh(
        'chassis_dock_bridge',
        makeRoundedBox(L.mountW * 0.72, 0.14 * S, 0.055 * S, 0.010 * S, 2, 2.4),
        matTrim
    );
    chassisBridge.position.set(0, -0.015 * S, 0.012 * S);
    packSwayPivot.add(chassisBridge);

    // Primary beveled reactor hull
    const chassisMain = markNamedPart(makeMesh(
        'reactor_chassis_main',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, { segments: 2, smoothness: 2.45, taper: 0.90 }),
        matPrimary
    ));
    chassisMain.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(chassisMain);

    // Upper armored carapace brow
    const upperCarapace = markNamedPart(makeMesh(
        'upper_armor_carapace',
        makeRoundedBox(L.bodyW * 0.94, 0.095 * S, L.bodyD * 0.96, 0.018 * S, { segments: 2, smoothness: 2.4, taper: 0.86 }),
        matTrim
    ));
    upperCarapace.position.set(0, L.bodyCenterY + L.bodyH * 0.42, L.bodyCenterZ + 0.008 * S);
    packSwayPivot.add(upperCarapace);

    // Lower protective skid & heat-shield bumper
    const lowerSkid = makeMesh(
        'lower_heat_bumper',
        makeRoundedBox(L.bodyW * 0.82, 0.058 * S, L.bodyD * 0.88, 0.014 * S, 2, 2.35),
        matTrim
    );
    lowerSkid.position.set(0, L.bodyCenterY - L.bodyH * 0.46, L.bodyCenterZ - 0.004 * S);
    packSwayPivot.add(lowerSkid);

    // Recessed dorsal technical bay on the outer (+Z) hull face
    const rearBay = makeMesh(
        'chassis_recessed_bay',
        makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.34, 0.028 * S, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
        matStripe
    );
    rearBay.position.set(0, L.bodyCenterY + L.bodyH * 0.24, L.bodyCenterZ + L.bodyD * 0.5 + 0.008 * S);
    packSwayPivot.add(rearBay);

    // Stencil decal mounted cleanly on the recessed bay face
    mountSurfaceDecal('jet_stencil_decal', rearBay, decalStencil, [L.bodyW * 0.60, L.bodyH * 0.22], {
        face: '+z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.014 * S, parent: packSwayPivot
    });

    // Chunky corner hardware rivets (1.5x vinyl scale) on outer armor
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(
                `chassis_bolt_${sx < 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`,
                new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6),
                matHardware
            );
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(sx * L.bodyW * 0.39, L.bodyCenterY + sy * L.bodyH * 0.36, L.bodyCenterZ + L.bodyD * 0.5 + 0.005 * S);
            packSwayPivot.add(bolt);
        }
    }

    // ---- 3. Energy Core Pivot (core_pivot Standard Contract) ----
    const coreShroudProfile = [
        [0, -0.022 * S],
        [L.rCore * 1.24, -0.022 * S],
        [L.rCore * 1.28, 0.014 * S],
        [L.rCore * 1.05, 0.028 * S],
        [L.rCore * 0.92, 0.018 * S],
        [0, 0.018 * S]
    ];
    const coreShroud = makeMesh('reactor_core_shroud', makeLatheProfile(coreShroudProfile, lodSeg(18, 12)), matTrim);
    coreShroud.rotation.x = Math.PI * 0.5;
    coreShroud.position.set(0, L.coreY, L.coreZ);
    packSwayPivot.add(coreShroud);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', packSwayPivot, [0, L.coreY, L.coreZ + 0.012 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('reactor_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)), matCore, false);
    coreGem.scale.set(1, 1, 0.62);
    corePivot.add(coreGem);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const vane = makeMesh(`core_turbine_vane_${i + 1}`, makeRoundedBox(0.014 * S, L.rCore * 0.78, 0.012 * S, 0.003 * S, 1, 2.2), matHardware);
        vane.position.set(Math.cos(ang) * L.rCore * 0.42, Math.sin(ang) * L.rCore * 0.42, 0.006 * S);
        vane.rotation.z = ang + 0.45;
        corePivot.add(vane);
    }

    const coreLens = makeMesh('reactor_core_lens', new THREE.SphereGeometry(L.rCore * 0.86, lodSeg(16, 10), lodSeg(10, 6), 0, Math.PI * 2, 0, Math.PI * 0.5), matGlass, false);
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.scale.set(1, 0.38, 1);
    coreLens.position.set(0, L.coreY, L.coreZ + 0.020 * S);
    packSwayPivot.add(coreLens);

    // ---- 4. Prismatic Dorsal Radiator Vent Slide (pouch_slide_pivot) ----
    const pouchSlidePivot = markNamedPart(mountPivotAtLocal('pouch_slide_pivot', packSwayPivot, [0, L.ventBaseY, L.ventBaseZ], {
        role: 'radiator_vent_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.ventMaxSlide] },
        defaultOpenRatio: 0.2
    }));

    const ventSlideOffset = makeOffsetGroup(pouchSlidePivot, 'vent_slide_offset', [0, 0, 0], [0, L.ventMaxSlide * openAmount, 0]);

    const ventHood = markNamedPart(makeMesh(
        'radiator_vent_hood',
        makeRoundedBox(L.ventW, L.ventH, L.ventD, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.85 }),
        matPrimary
    ));
    ventHood.position.set(0, 0, 0);
    ventSlideOffset.add(ventHood);

    // Internal telescoping guide rails & glowing thermal heatsink revealed on slide-up
    const heatCoreBlock = makeMesh(
        'radiator_heat_core',
        makeRoundedBox(L.ventW * 0.72, L.ventMaxSlide + 0.03 * S, L.ventD * 0.64, 0.008 * S, 1, 2.2),
        matCore,
        false
    );
    heatCoreBlock.position.set(0, -(L.ventMaxSlide * 0.5 + 0.016 * S), 0);
    ventSlideOffset.add(heatCoreBlock);

    for (let i = 0; i < 4; i++) {
        const finY = -0.025 * S - i * (0.022 * S);
        const fin = makeMesh(
            `radiator_cooling_fin_${i + 1}`,
            makeRoundedBox(L.ventW * 0.84, 0.008 * S, L.ventD * 0.78, 0.002 * S, 1, 2.1),
            matHardware
        );
        fin.position.set(0, finY, 0);
        ventSlideOffset.add(fin);
    }

    // ---- 5. Twin Armored Fuel Pods, Manifolds & Gimbaled De Laval Nozzles (-X = Left, +X = Right) ----
    const tankProfile = [
        [0, -L.tankH * 0.5],
        [L.rTank * 0.86, -L.tankH * 0.5],
        [L.rTank, -L.tankH * 0.36],
        [L.rTank, L.tankH * 0.34],
        [L.rTank * 0.88, L.tankH * 0.46],
        [L.rTank * 0.62, L.tankH * 0.5],
        [0, L.tankH * 0.5]
    ];
    const nozzleProfile = [
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleTop * 0.94, -L.nozzleLen * 0.16],
        [L.rNozzleThroat, -L.nozzleLen * 0.36],
        [L.rNozzleExit * 0.86, -L.nozzleLen * 0.74],
        [L.rNozzleExit, -L.nozzleLen],
        [L.rNozzleExit * 0.82, -L.nozzleLen],
        [L.rNozzleThroat * 0.78, -L.nozzleLen * 0.42],
        [0, -L.nozzleLen * 0.42]
    ];

    const thrusterOffsets = {};
    const thrusterPivots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1; // Back-Mount Handedness Iron Law: -X = Left, +X = Right

        // Upper & lower armored pylon struts connecting chassis to fuel pod
        makeStrutBetween(
            `pod_pylon_upper_${side}`,
            [sgn * (L.bodyW * 0.42), L.podY + 0.075 * S, L.bodyCenterZ],
            [sgn * L.podSpanX, L.podY + 0.075 * S, L.podZ],
            [0.024 * S, 0.022 * S],
            matTrim,
            { embed: 0.024 * S, radialSeg: 8, parent: packSwayPivot }
        );
        makeStrutBetween(
            `pod_pylon_lower_${side}`,
            [sgn * (L.bodyW * 0.42), L.podY - 0.075 * S, L.bodyCenterZ],
            [sgn * L.podSpanX, L.podY - 0.075 * S, L.podZ],
            [0.022 * S, 0.020 * S],
            matTrim,
            { embed: 0.024 * S, radialSeg: 8, parent: packSwayPivot }
        );

        // Armored fuel canister
        const tank = markNamedPart(makeMesh(`fuel_pod_${side}`, makeLatheProfile(tankProfile, lodSeg(18, 12)), matPrimary));
        tank.position.set(sgn * L.podSpanX, L.podY, L.podZ);
        packSwayPivot.add(tank);

        // Top intake scoop cap + reinforcement collar bands
        const intakeCap = makeMesh(
            `pod_intake_cap_${side}`,
            makeRoundedBox(L.rTank * 1.48, 0.048 * S, L.rTank * 1.42, 0.012 * S, 2, 2.4),
            matTrim
        );
        intakeCap.position.set(sgn * L.podSpanX, L.podY + L.tankH * 0.48, L.podZ);
        packSwayPivot.add(intakeCap);

        for (const [bIdx, bandY] of [0.062 * S, -0.068 * S].entries()) {
            const band = makeMesh(
                `pod_collar_band_${side}_${bIdx + 1}`,
                new THREE.CylinderGeometry(L.rTank * 1.07, L.rTank * 1.07, 0.024 * S, lodSeg(16, 10)),
                matStripe
            );
            band.position.set(sgn * L.podSpanX, L.podY + bandY, L.podZ);
            packSwayPivot.add(band);
        }

        // Curved fuel manifold pipe from chassis top into canister shoulder
        const pipePts = [
            [sgn * (L.bodyW * 0.36), L.bodyCenterY + L.bodyH * 0.34, L.bodyCenterZ + 0.04 * S],
            [sgn * (L.podSpanX * 0.78), L.podY + L.tankH * 0.42, L.podZ + 0.045 * S],
            [sgn * L.podSpanX, L.podY + L.tankH * 0.24, L.podZ + L.rTank * 0.78]
        ];
        const pipe = makeMesh(`fuel_manifold_pipe_${side}`, makeTaperedTube(pipePts, L.rPipe, 10, 8), matHardware);
        packSwayPivot.add(pipe);

        // Gimbaled thruster nozzle pivot
        const thrusterPivot = markNamedPart(mountPivotAtLocal(`thruster_${side}_pivot`, packSwayPivot, [sgn * L.podSpanX, L.nozzlePivotY, L.nozzlePivotZ], {
            role: 'thruster_gimbal',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 35], z: side === 'l' ? [-18, 8] : [-8, 18] }
        }));
        thrusterPivots[side] = thrusterPivot;

        const gimbalOffset = makeOffsetGroup(thrusterPivot, `thruster_gimbal_offset_${side}`, [openAmount * 0.24, 0, 0], [0, 0, 0]);
        thrusterOffsets[side] = gimbalOffset;

        const gimbalRing = makeMesh(
            `thruster_gimbal_ring_${side}`,
            new THREE.CylinderGeometry(L.rNozzleTop * 1.18, L.rNozzleTop * 1.18, 0.032 * S, lodSeg(16, 10)),
            matHardware
        );
        gimbalOffset.add(gimbalRing);

        const nozzleBell = markNamedPart(makeMesh(
            `thruster_nozzle_bell_${side}`,
            makeLatheProfile(nozzleProfile, lodSeg(20, 12)),
            matTrim
        ));
        gimbalOffset.add(nozzleBell);

        // 4 outer vectoring petal fins around each bell nozzle
        for (let p = 0; p < 4; p++) {
            const pAng = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
            const petal = makeMesh(
                `nozzle_petal_${side}_${p + 1}`,
                makeRoundedBox(0.016 * S, L.nozzleLen * 0.56, 0.032 * S, 0.004 * S, 1, 2.2),
                matHardware
            );
            petal.position.set(
                Math.cos(pAng) * (L.rNozzleExit * 0.86),
                -L.nozzleLen * 0.68,
                Math.sin(pAng) * (L.rNozzleExit * 0.86)
            );
            petal.rotation.y = -pAng;
            gimbalOffset.add(petal);
        }

        // Recessed plasma throat disc inside nozzle bell (localized emissive)
        const throatCore = makeMesh(
            `thruster_plasma_throat_${side}`,
            new THREE.CylinderGeometry(L.rNozzleThroat * 0.92, L.rNozzleExit * 0.72, 0.024 * S, lodSeg(14, 10)),
            matCore,
            false
        );
        throatCore.position.set(0, -L.nozzleLen * 0.56, 0);
        gimbalOffset.add(throatCore);

        // Thruster VFX socket mounted on gimbalOffset so it tracks vector preview
        addSocket(`thruster_fx_${side}`, gimbalOffset, [0, -L.nozzleLen, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });

        addCollider({
            name: `col_thruster_${side}`,
            type: 'capsule',
            parentNode: thrusterPivot,
            center: [0, -L.nozzleLen * 0.5, 0],
            radius: L.rNozzleExit * 0.95,
            height: L.nozzleLen * 1.15,
            axis: 'y',
            layer: 'equipment'
        });
    }

    // ---- 6. Optional Stabilizer Winglets & Hero Asymmetry (Comms Mast + Left Pressure Gauge + Right Coolant Tank) ----
    if (hasStabilizerFins) {
        const finPts = [
            [0, 0],
            [0.145 * S, 0.055 * S],
            [0.175 * S, 0.145 * S],
            [0.095 * S, 0.155 * S],
            [0, 0.075 * S]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const finGeo = makeBeveledExtrude(finPts, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });
            const finMesh = markNamedPart(makeMesh(`stabilizer_fin_${side}`, finGeo, matPrimary));
            finMesh.position.set(sgn * (L.podSpanX + L.rTank * 0.65), L.podY + 0.02 * S, L.podZ - 0.01 * S);
            if (sgn < 0) finMesh.rotation.y = Math.PI;
            finMesh.rotation.z = sgn * -0.18;
            packSwayPivot.add(finMesh);

            const navLed = makeMesh(`fin_nav_led_${side}`, makeRoundedBox(0.014 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.1), matCore, false);
            navLed.position.set(sgn * (L.podSpanX + L.rTank * 0.65 + 0.145 * S), L.podY + 0.135 * S, L.podZ);
            packSwayPivot.add(navLed);
        }

        // Asymmetric Right-Side (+X) Telemetry Antenna Mast
        const mastBase = makeMesh('comms_mast_base', makeRoundedBox(0.040 * S, 0.044 * S, 0.040 * S, 0.008 * S, 2, 2.3), matTrim);
        mastBase.position.set(L.podSpanX, L.podY + L.tankH * 0.56, L.podZ - 0.01 * S);
        const mastRod = makeMesh('comms_antenna_rod', makeTaperedTube([[0, 0, 0], [0.025 * S, 0.21 * S, -0.02 * S]], [0.009 * S, 0.003 * S], 8, 6), matHardware);
        mastRod.position.set(L.podSpanX, L.podY + L.tankH * 0.58, L.podZ - 0.01 * S);
        const mastTip = makeMesh('comms_beacon_tip', new THREE.SphereGeometry(0.011 * S, 8, 6), matCore, false);
        mastTip.position.set(L.podSpanX + 0.025 * S, L.podY + L.tankH * 0.58 + 0.21 * S, L.podZ - 0.03 * S);
        packSwayPivot.add(mastBase, mastRod, mastTip);
    }

    // Asymmetric Left-Side (-X) Circular Pressure Gauge Dial (clipCircle + shape: 'circle')
    const gaugeHousing = makeMesh('pressure_gauge_bezel', new THREE.CylinderGeometry(0.034 * S, 0.036 * S, 0.022 * S, lodSeg(16, 10)), matHardware);
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(-L.podSpanX, L.podY + 0.01 * S, L.podZ + L.rTank + 0.004 * S);
    packSwayPivot.add(gaugeHousing);
    mountSurfaceDecal('pressure_gauge_dial', gaugeHousing, decalGauge, [0.056 * S, 0.056 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: packSwayPivot
    });

    // Asymmetric Right-Side (+X) Auxiliary Coolant Cartridge
    const coolantCan = makeMesh(
        'aux_coolant_cartridge',
        new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.135 * S, lodSeg(12, 8)),
        matStripe
    );
    coolantCan.position.set(L.podSpanX + L.rTank * 0.85, L.podY - 0.03 * S, L.podZ + 0.038 * S);
    coolantCan.rotation.z = -0.12;
    packSwayPivot.add(coolantCan);

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('top_stack', ventSlideOffset, [0, L.ventH * 0.5 + 0.008 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([chassisMain, upperCarapace, lowerSkid], {
        name: 'col_jetpack_body', type: 'box', parentNode: packSwayPivot, pad: 0.01 * S, layer: 'equipment'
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