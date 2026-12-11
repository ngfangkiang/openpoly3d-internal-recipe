// Asset: tri_fold_seraphim_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tri-Fold Seraphim Mechanical Wings: 3-stage Z-fold back-mount rig with scapula hub, spinning reactor core, seraphim mecha plumage, and sliding vernier pods.

export const meta = {
    id: 'tri_fold_seraphim_wings',
    name: 'Tri-Fold Seraphim Mechanical Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'thruster_boost'],
    sceneTags: ['wings', 'seraphim', 'mecha', 'wearable', 'back_mount', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aegis_ivory', options: ['aegis_ivory', 'archangel_gold', 'eclipse_obsidian'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasVernierPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Seraphim Glide', values: { colorway: 'aegis_ivory', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, hasVernierPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tri-Fold Stowed', values: { colorway: 'aegis_ivory', pauldronsTier: 1, spanRatio: 0.85, foldAmount: 0.9, hasVernierPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archangel Overdrive', values: { colorway: 'archangel_gold', pauldronsTier: 3, spanRatio: 1.25, foldAmount: 0.0, hasVernierPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Afterburner', values: { colorway: 'eclipse_obsidian', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasVernierPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Recon Aero', values: { colorway: 'eclipse_obsidian', pauldronsTier: 1, spanRatio: 1.15, foldAmount: 0.4, hasVernierPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['seraphim_paladin_helm', 'aegis_valkyrie_lance', 'solar_halo_vfx', 'mecha_valkyrie_avatar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeFeatherGeo, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aegis_ivory', 'archangel_gold', 'eclipse_obsidian'], 'aegis_ivory');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.85, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasVernierPods = options.hasVernierPods !== undefined ? Boolean(options.hasVernierPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasVernierPods, nightMode, scale: S });

    const PALETTES = {
        aegis_ivory: { armor: '#EEF5FB', trim: '#3A414A', hardware: '#D4A24C', core: '#00E5FF', pad: '#2E333B' },
        archangel_gold: { armor: '#FFF6E5', trim: '#243B6B', hardware: '#D4A24C', core: '#FF9E2C', pad: '#33302E' },
        eclipse_obsidian: { armor: '#343A46', trim: '#7A828E', hardware: '#B8C4D0', core: '#FF3B6B', pad: '#22262E' }
    };
    const pal = PALETTES[colorway] || PALETTES.aegis_ivory;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.058 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.34 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.46 * S * spanRatio,
        rCore: 0.044 * S,
        rDrum: 0.036 * S,
        rNozzle: 0.028 * S,
        rHalo: 0.165 * S,
        vernierSlideMax: 0.10 * S
    });

    const matArmor = makeMat('mat_wing_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_wing_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.36, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_wing_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matPad = makeMat('mat_wing_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_wing_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matHalo = makeMat('mat_wing_halo', 'emissive_core', {
        color: pal.core, roughness: 0.16, metalness: 0.04, transparent: true, opacity: 0.34, depthWrite: false,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const emblemDecalMat = makeCanvasDecal('decal_seraphim_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#1E2430';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.18);
        ctx.lineTo(cx + w * 0.12, cy);
        ctx.lineTo(cx, h * 0.82);
        ctx.lineTo(cx - w * 0.12, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.028;
        for (const dir of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + dir * w * 0.14, cy);
            ctx.lineTo(cx + dir * w * 0.32, cy - h * 0.16);
            ctx.moveTo(cx + dir * w * 0.14, cy + h * 0.06);
            ctx.lineTo(cx + dir * w * 0.28, cy + h * 0.14);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aegis_ivory;
        if (matByName.mat_wing_armor) matByName.mat_wing_armor.color.set(p.armor);
        if (matByName.mat_wing_trim) matByName.mat_wing_trim.color.set(p.trim);
        if (matByName.mat_wing_hardware) matByName.mat_wing_hardware.color.set(p.hardware);
        if (matByName.mat_wing_pad) matByName.mat_wing_pad.color.set(p.pad);
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(p.core);
            setDayEmissive(matByName.mat_wing_core, p.core, 0.25);
            setNightEmissive(matByName.mat_wing_core, p.core, 1.35);
        }
        if (matByName.mat_wing_halo) {
            matByName.mat_wing_halo.color.set(p.core);
            setDayEmissive(matByName.mat_wing_halo, p.core, 0.20);
            setNightEmissive(matByName.mat_wing_halo, p.core, 0.95);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const mountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.18 * S, 0.20 * S, 0.028 * S, 0.008 * S, 2, 2.4), matPad);
    mountPad.position.set(0, 0, -L.hubZ + 0.014 * S);
    const mountBridge = makeMesh('harness_mount_bridge', makeRoundedBox(0.12 * S, 0.14 * S, L.hubZ * 0.95, 0.010 * S, 2, 2.3), matTrim);
    mountBridge.position.set(0, 0, -L.hubZ * 0.45);
    const hubChassis = markNamedPart(makeMesh('harness_hub_chassis', makeRoundedBox(0.24 * S, 0.27 * S, 0.072 * S, 0.020 * S, 2, 2.5), matArmor));
    const hubBay = makeMesh('harness_hub_bay', makeRecessedPanel(0.16 * S, 0.17 * S, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' }), matTrim);
    hubBay.position.set(0, -0.005 * S, 0.032 * S);

    const hubCrestPlaque = makeMesh('harness_crest_plaque', makeRoundedBox(0.088 * S, 0.088 * S, 0.022 * S, 0.008 * S, 2, 2.4), matHardware);
    hubCrestPlaque.position.set(0, 0.132 * S, 0.024 * S);
    const hubSpineBot = makeMesh('harness_spine_tail', makeRoundedBox(0.10 * S, 0.075 * S, 0.044 * S, 0.012 * S, 2, 2.4), matTrim);
    hubSpineBot.position.set(0, -0.145 * S, 0.012 * S);
    const hubFinBot = makeMesh('harness_spine_fin', makeRoundedBox(0.046 * S, 0.068 * S, 0.052 * S, 0.009 * S, 2, 2.3), matHardware);
    hubFinBot.position.set(0, -0.165 * S, 0.026 * S);

    hubBone.add(mountPad, mountBridge, hubChassis, hubBay, hubCrestPlaque, hubSpineBot, hubFinBot);
    mountSurfaceDecal('decal_hub_emblem', hubCrestPlaque, emblemDecalMat, [0.066 * S, 0.066 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hubBone
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const yoke = makeMesh(`harness_scapula_yoke_${tag}`, makeRoundedBox(L.scapulaHalfW * 0.95, 0.072 * S, 0.054 * S, 0.014 * S, 2, 2.4), matTrim);
        yoke.position.set(sgn * L.scapulaHalfW * 0.56, 0.042 * S, 0.004 * S);
        const yokeCap = makeMesh(`harness_yoke_cap_${tag}`, makeRoundedBox(0.048 * S, 0.084 * S, 0.062 * S, 0.012 * S, 2, 2.4), matHardware);
        yokeCap.position.set(sgn * L.scapulaHalfW * 0.88, 0.042 * S, 0.008 * S);
        hubBone.add(yoke, yokeCap);
        for (const ry of [-0.082 * S, 0.078 * S]) {
            const rivet = makeMesh(`hub_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 6), matHardware);
            rivet.rotation.x = Math.PI * 0.5;
            rivet.position.set(sgn * 0.095 * S, ry, 0.036 * S);
            hubBone.add(rivet);
        }
    }

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, -0.005 * S, 0.048 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 20, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystal = makeMesh('seraphim_core_crystal', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    const coreGyroRing = makeMesh('seraphim_core_ring', new THREE.TorusGeometry(L.rCore * 1.38, 0.009 * S, 6, lodSeg(16, 10)), matHardware);
    const coreLens = makeMesh('seraphim_core_lens', new THREE.SphereGeometry(L.rCore * 1.18, lodSeg(14, 10), lodSeg(10, 8)), matGlass, false);
    coreLens.scale.set(1, 1, 0.42);
    coreLens.position.set(0, 0, 0.012 * S);
    corePivot.add(coreCrystal, coreGyroRing, coreLens);

    if (hasVernierPods) {
        const haloPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = -Math.PI * 0.68 + (i / 12) * Math.PI * 1.36;
            haloPts.push([Math.sin(a) * L.rHalo, 0.24 * S + Math.cos(a) * L.rHalo * 0.72, -0.012 * S]);
        }
        const haloArc = markNamedPart(makeMesh('seraphim_halo_arc', makeTaperedTube(haloPts, 0.012 * S, 16, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matHardware));
        hubBone.add(haloArc);
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            makeStrutBetween(`halo_pylon_${tag}`, [sgn * 0.055 * S, 0.11 * S, 0.004 * S], [sgn * L.rHalo * 0.62, 0.24 * S - L.rHalo * 0.34, -0.012 * S], [0.011 * S, 0.008 * S], matTrim, { embed: 0.014 * S, parent: hubBone });
            const pip = makeMesh(`halo_pip_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matCore, false);
            pip.position.set(sgn * L.rHalo * 0.88, 0.24 * S + L.rHalo * 0.24, -0.008 * S);
            hubBone.add(pip);
        }
    }

    const drumGeo = makeLatheProfile([
        [0, -0.028 * S], [L.rDrum * 0.85, -0.028 * S], [L.rDrum, -0.018 * S],
        [L.rDrum, 0.018 * S], [L.rDrum * 0.85, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(14, 10));
    drumGeo.rotateX(Math.PI * 0.5);

    const nozzleGeo = makeLatheProfile([
        [0, 0.042 * S], [L.rNozzle * 0.72, 0.042 * S], [L.rNozzle * 0.84, 0.012 * S],
        [L.rNozzle * 1.16, -0.045 * S], [L.rNozzle * 0.92, -0.045 * S], [0, -0.028 * S]
    ], lodSeg(14, 10));

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'avian', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const shDrum = makeMesh(`wing_shoulder_drum_${side}`, drumGeo, matHardware);
        const shFairing = markNamedPart(makeMesh(`wing_shoulder_fairing_${side}`, makeRoundedBox(0.11 * S, 0.088 * S, 0.072 * S, 0.018 * S, 2, 2.5), matArmor));
        shFairing.position.set(sgn * 0.04 * S, 0.032 * S, 0.008 * S);
        makeStrutBetween(`wing_humerus_spar_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.026 * S, 0.022 * S], matTrim, { embed: 0.015 * S, parent: chain.shoulderHost });
        chain.shoulderHost.add(shDrum, shFairing);

        const elDrum = makeMesh(`wing_elbow_drum_${side}`, drumGeo, matHardware);
        elDrum.scale.set(0.86, 0.86, 0.86);
        const elGuard = makeMesh(`wing_elbow_guard_${side}`, makeRoundedBox(0.084 * S, 0.076 * S, 0.064 * S, 0.016 * S, 2, 2.4), matArmor);
        elGuard.position.set(sgn * 0.018 * S, 0.028 * S, 0.010 * S);
        const elIntake = makeMesh(`wing_elbow_intake_${side}`, makeRoundedBox(0.062 * S, 0.042 * S, 0.048 * S, 0.010 * S, 2, 2.3), matTrim);
        elIntake.position.set(chain.radiusEndLocal[0] * 0.42, chain.radiusEndLocal[1] * 0.42 + 0.038 * S, 0.012 * S);
        makeStrutBetween(`wing_radius_boom_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.022 * S, 0.018 * S], matTrim, { embed: 0.015 * S, parent: chain.elbowHost });
        chain.elbowHost.add(elDrum, elGuard, elIntake);

        const wrHousing = makeMesh(`wing_wrist_housing_${side}`, makeRoundedBox(0.068 * S, 0.062 * S, 0.054 * S, 0.014 * S, 2, 2.4), matHardware);
        const wrSpur = makeMesh(`wing_wrist_spur_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.055 * S, 0.11 * S, 0.035 * S]], [0.016 * S, 0.004 * S], 8, 6), matArmor);
        makeStrutBetween(`wing_manus_spar_${side}`, [0, 0, 0], chain.manusEndLocal, [0.018 * S, 0.011 * S], matTrim, { embed: 0.014 * S, parent: chain.wristHost });
        chain.wristHost.add(wrHousing, wrSpur);

        buildAvianWingPlumage(chain, {
            primary: matArmor,
            covert: matTrim,
            tip: matHardware,
            frame: matHardware
        }, {
            scale: S,
            style: 'seraphim_mecha',
            scapularCount: 3,
            secondaryCount: 5,
            primaryCount: 5,
            includeLeadingArm: true
        });

        const tipFanPivot = markNamedPart(makeBonePivot(`wing_tip_fan_${side}_pivot`, chain.wristHost, chain.manusEndLocal, {
            role: 'wing_tip_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-25, 45] : [-45, 25] }
        }));
        const tipCap = makeMesh(`wing_tip_cap_${side}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.038 * S, 0.010 * S, 2, 2.4), matHardware);
        tipFanPivot.add(tipCap);

        const tipAngles = [0.22, -0.18];
        for (let tIdx = 0; tIdx < tipAngles.length; tIdx++) {
            const bladeLen = (0.34 - tIdx * 0.05) * S * spanRatio;
            const bladeGeo = makeFeatherGeo(bladeLen, 0.066 * S, 0.014 * S, { side, style: 'seraphim_mecha', droop: 0.02 * S });
            const bladeMesh = makeMesh(`wing_tip_blade_${tIdx + 1}_${side}`, bladeGeo, tIdx === 0 ? matArmor : matHardware);
            bladeMesh.rotation.set(0.08, sgn * (Math.PI * 0.44 - tIdx * 0.14), sgn * tipAngles[tIdx]);
            bladeMesh.position.set(0, -tIdx * 0.018 * S, tIdx * 0.008 * S);
            tipFanPivot.add(bladeMesh);
        }

        if (hasVernierPods) {
            const energyPinionGeo = makeFeatherGeo(0.28 * S * spanRatio, 0.034 * S, 0.009 * S, { side, style: 'seraphim_mecha', droop: 0.01 * S });
            const energyPair = makeVolumetricShellPair(`wing_energy_pinion_${side}`, energyPinionGeo, matCore, matHalo, { coreScale: 0.86 });
            energyPair.group.rotation.set(0.06, sgn * Math.PI * 0.48, sgn * 0.04);
            energyPair.group.position.set(0, -0.008 * S, 0.016 * S);
            tipFanPivot.add(energyPair.group);

            const vernierAnchor = [
                chain.radiusEndLocal[0] * 0.46,
                chain.radiusEndLocal[1] * 0.46 + 0.025 * S,
                0.046 * S
            ];
            const vernierPivot = markNamedPart(makeBonePivot(`vernier_flap_${side}_pivot`, chain.elbowHost, vernierAnchor, {
                role: 'vernier_slide', kind: 'prismatic_slide', axes: ['x'],
                limitsMeters: { x: side === 'l' ? [-L.vernierSlideMax, 0] : [0, L.vernierSlideMax] },
                defaultOpenRatio: 0
            }));
            const vernierOffset = makeOffsetGroup(vernierPivot, `vernier_flap_${side}_offset`, [0, 0, 0], [0, 0, 0]);
            const podCowl = makeMesh(`vernier_pod_cowl_${side}`, makeRoundedBox(0.084 * S, 0.125 * S, 0.056 * S, 0.014 * S, 2, 2.4), matArmor);
            const podPylon = makeMesh(`vernier_pod_pylon_${side}`, makeRoundedBox(0.042 * S, 0.068 * S, 0.048 * S, 0.008 * S, 2, 2.3), matTrim);
            podPylon.position.set(0, 0.008 * S, -0.032 * S);
            const podNozzle = makeMesh(`vernier_nozzle_${side}`, nozzleGeo, matHardware);
            podNozzle.position.set(0, -0.072 * S, 0.006 * S);
            const podGlow = makeMesh(`vernier_nozzle_glow_${side}`, new THREE.CylinderGeometry(L.rNozzle * 0.78, L.rNozzle * 0.62, 0.018 * S, lodSeg(12, 8)), matCore, false);
            podGlow.position.set(0, -0.102 * S, 0.006 * S);
            vernierOffset.add(podCowl, podPylon, podNozzle, podGlow);

            addSocket(`thruster_fx_${side}`, vernierOffset, [0, -0.115 * S, 0.006 * S], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
        }

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.52, chain.radiusEndLocal[1] * 0.52 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, 0, sgn * 0.18],
            halfExtents: [L.radiusLen * 0.68, 0.28 * S, 0.085 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub', type: 'box', parentNode: hubBone,
        center: [0, 0, 0], halfExtents: [0.15 * S, 0.16 * S, 0.065 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}