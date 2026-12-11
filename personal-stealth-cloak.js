// Asset: personal_stealth_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Tactical optic-camo stealth cloak (cape_gear) with rigid pauldron-clearing collar yoke,
// decoupled 3-bone skinned mantle + bifurcated hem corners, and articulated stealth emitter fins.

export const meta = {
    id: 'personal_stealth_cloak',
    name: 'Personal Stealth Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'optic_camo_cloak', 'articulated_drape'],
    sceneTags: ['cape', 'cloak', 'stealth', 'scifi', 'tactical', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'phantom_slate', options: ['phantom_slate', 'urban_ghost', 'eclipse_crimson'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        cloakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasStealthNodes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Phantom Slate Active', values: { colorway: 'phantom_slate', pauldronsTier: 2, cloakLength: 1.0, openAmount: 0.0, hasStealthNodes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Urban Recon Short', values: { colorway: 'urban_ghost', pauldronsTier: 1, cloakLength: 0.75, openAmount: 0.25, hasStealthNodes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Pauldron Mantle', values: { colorway: 'phantom_slate', pauldronsTier: 3, cloakLength: 1.25, openAmount: 0.5, hasStealthNodes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eclipse Overdrive', values: { colorway: 'eclipse_crimson', pauldronsTier: 2, cloakLength: 1.05, openAmount: 0.75, hasStealthNodes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Ghost Drape', values: { colorway: 'urban_ghost', pauldronsTier: 1, cloakLength: 1.15, openAmount: 0.0, hasStealthNodes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_nvg_visor', 'cyber_recon_pack', 'stealth_combat_hood', 'optic_camo_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['phantom_slate', 'urban_ghost', 'eclipse_crimson'], 'phantom_slate');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const cloakLength = clamp(options.cloakLength, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasStealthNodes = options.hasStealthNodes !== undefined ? Boolean(options.hasStealthNodes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, cloakLength, openAmount, hasStealthNodes, nightMode, scale: S });

    const PALETTES = {
        phantom_slate: { cloth: '#2B323D', capelet: '#3A4454', trim: '#1F242C', metal: '#9AA7B5', accent: '#00E5FF' },
        urban_ghost: { cloth: '#5B6470', capelet: '#768290', trim: '#2E343E', metal: '#B8C4D0', accent: '#38F2A8' },
        eclipse_crimson: { cloth: '#252129', capelet: '#3C232E', trim: '#1B181E', metal: '#8A939E', accent: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.phantom_slate;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        cloakLength,
        pauldronsTier,
        collarHalfW: Math.max(0.21 * S, (clr.collarHalfW || 0.22) * S),
        archLiftY: Math.max(0.048 * S, (clr.shoulderArchLiftY || 0.055) * S),
        backClearZ: Math.max(0.052 * S, (clr.backClearZ || 0.055) * S),
        collarY: (clr.pauldronClearY || 0.04) * S,
        yokeW: 0.24 * S,
        yokeH: 0.145 * S,
        yokeD: 0.056 * S,
        capeW: Math.max(0.46 * S, (clr.collarHalfW || 0.22) * 2.15 * S),
        capeLen: 0.96 * S * cloakLength,
        capeThick: 0.014 * S,
        capeletLen: 0.34 * S * cloakLength,
        rCore: 0.032 * S,
        rCollarTube: 0.022 * S,
        rRibbon: 0.011 * S
    });

    const matCloak = makeMat('mat_cloak_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.04,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCapelet = makeMat('mat_cloak_capelet', 'primary_surface', {
        color: pal.capelet, roughness: 0.56, metalness: 0.08,
        microKind: 'carbon_weave', side: THREE.DoubleSide
    });
    const matTrim = makeMat('mat_cloak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.06,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cloak_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cloak_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissive = makeMat('mat_cloak_optic', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalYokeMat = makeCanvasDecal('decal_stealth_yoke', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.82)';
        ctx.lineWidth = 4;
        const cx = w * 0.5;
        const cy = h * 0.44;
        const rad = w * 0.22;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i - Math.PI / 6;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(220, 236, 248, 0.78)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.74);
        ctx.lineTo(w * 0.50, h * 0.84);
        ctx.lineTo(w * 0.82, h * 0.74);
        ctx.stroke();

        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OPTIC-09', cx, cy, w * 0.38);
    }, {
        width: 256, height: 256, roughness: 0.35, metalness: 0.12,
        transparent: true, alphaTest: 0.1,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.phantom_slate;
        if (matByName.mat_cloak_cloth) matByName.mat_cloak_cloth.color.set(p.cloth);
        if (matByName.mat_cloak_capelet) matByName.mat_cloak_capelet.color.set(p.capelet);
        if (matByName.mat_cloak_trim) matByName.mat_cloak_trim.color.set(p.trim);
        if (matByName.mat_cloak_metal) matByName.mat_cloak_metal.color.set(p.metal);
        if (matByName.mat_cloak_optic) {
            matByName.mat_cloak_optic.color.set(p.accent);
            setDayEmissive(matByName.mat_cloak_optic, p.accent, 0.25);
            setNightEmissive(matByName.mat_cloak_optic, p.accent, 1.35);
        }
        if (matByName.decal_stealth_yoke) {
            setDayEmissive(matByName.decal_stealth_yoke, p.accent, 0.18);
            setNightEmissive(matByName.decal_stealth_yoke, p.accent, 0.95);
        }
    });

    // ---- 1. Rigid Collar Yoke & Pauldron-Clearing Arch ----
    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const mountPad = makeMesh('collar_mount_pad', makeRoundedBox(L.yokeW * 0.72, L.yokeH * 0.82, L.backClearZ * 0.92, 0.012 * S, 2, 2.4), matTrim);
    mountPad.position.set(0, 0, -L.backClearZ * 0.54);
    collarPivot.add(mountPad);

    const yokeHub = markNamedPart(makeMesh('stealth_yoke_hub', makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.016 * S, 2, 2.5), matMetal));
    collarPivot.add(yokeHub);

    const yokeRecess = makeMesh('yoke_telemetry_bay', makeRecessedPanel(L.yokeW * 0.68, L.yokeH * 0.58, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matTrim);
    yokeRecess.position.set(0, -0.020 * S, L.yokeD * 0.5 + 0.004 * S);
    collarPivot.add(yokeRecess);

    mountSurfaceDecal('decal_yoke_emblem', yokeRecess, decalYokeMat, [L.yokeW * 0.44, L.yokeH * 0.36], {
        face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.010 * S, conformToSurface: 'auto', parent: collarPivot
    });

    const collarShroudGeo = makeCurvedPatch(L.collarHalfW * 1.48, 0.105 * S, 0.016 * S, 0.55, 0.14, { segX: lodSeg(12, 8), segY: lodSeg(6, 4) });
    const collarShroud = markNamedPart(makeMesh('tactical_collar_shroud', collarShroudGeo, matCapelet));
    collarShroud.position.set(0, L.yokeH * 0.48 + L.archLiftY * 0.32, 0.008 * S);
    collarShroud.rotation.x = -0.22;
    collarPivot.add(collarShroud);

    const collarRimPts = [
        [-L.collarHalfW * 0.72, L.yokeH * 0.72 + L.archLiftY * 0.34, -0.068 * S],
        [-L.collarHalfW * 0.42, L.yokeH * 0.84 + L.archLiftY * 0.42, 0.012 * S],
        [0, L.yokeH * 0.88 + L.archLiftY * 0.46, 0.032 * S],
        [L.collarHalfW * 0.42, L.yokeH * 0.84 + L.archLiftY * 0.42, 0.012 * S],
        [L.collarHalfW * 0.72, L.yokeH * 0.72 + L.archLiftY * 0.34, -0.068 * S]
    ];
    const collarRimPiping = makeMesh('collar_rim_piping', makeTaperedTube(collarRimPts, 0.010 * S, lodSeg(14, 10), 6, { profile: 'd_trim' }), matTrim);
    collarPivot.add(collarRimPiping);

    // Pauldron-clearing shoulder arches (Back-Mount Handedness: -X = Left _l, +X = Right _r)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const archPts = [
            [sgn * L.yokeW * 0.38, 0.015 * S, 0.004 * S],
            [sgn * L.collarHalfW * 0.74, L.archLiftY * 0.85, -0.008 * S],
            [sgn * L.collarHalfW * 1.02, L.archLiftY * 0.58, -0.056 * S],
            [sgn * L.collarHalfW * 0.94, -0.018 * S, -0.102 * S]
        ];
        const archMesh = markNamedPart(makeMesh(`collar_arch_${side}`, makeTaperedTube(archPts, [L.rCollarTube * 1.15, L.rCollarTube, L.rCollarTube * 0.88, L.rCollarTube * 0.72], lodSeg(12, 8), 8, { profile: 'd_trim' }), matMetal));
        collarPivot.add(archMesh);

        const rivet = makeMesh(`yoke_rivet_${side}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.4), matMetal);
        rivet.position.set(sgn * L.yokeW * 0.39, 0.038 * S, L.yokeD * 0.5 + 0.003 * S);
        collarPivot.add(rivet);
    }

    // Hero Asymmetric Clasp on anatomical Left (-X) vs compact quick-release latch on Right (+X)
    const claspL = markNamedPart(makeMesh('asymm_clasp_l', makeRoundedBox(0.058 * S, 0.064 * S, 0.036 * S, 0.010 * S, 2, 2.5), matMetal));
    claspL.position.set(-L.collarHalfW * 0.92, -0.012 * S, -0.096 * S);
    claspL.rotation.y = 0.42;
    const claspLedL = makeMesh('asymm_clasp_led_l', makeRoundedBox(0.018 * S, 0.030 * S, 0.010 * S, 0.003 * S, 2, 2.2), matEmissive, false);
    claspLedL.position.set(0, 0, 0.018 * S);
    claspL.add(claspLedL);
    collarPivot.add(claspL);

    const latchR = markNamedPart(makeMesh('quick_latch_r', makeRoundedBox(0.038 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.4), matTrim));
    latchR.position.set(L.collarHalfW * 0.92, -0.014 * S, -0.096 * S);
    latchR.rotation.y = -0.42;
    collarPivot.add(latchR);

    // Central Optic-Camo Energy Core (standard core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarPivot, [0, 0.032 * S, L.yokeD * 0.5 + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('stealth_core_prism', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matEmissive, false);
    coreGem.scale.set(0.85, 1.15, 0.65);
    corePivot.add(coreGem);

    const coreLens = makeMesh('stealth_core_lens', makeRoundedBox(L.rCore * 2.25, L.rCore * 2.55, 0.018 * S, 0.008 * S, 2, 2.4), matGlass, false);
    coreLens.position.set(0, 0.032 * S, L.yokeD * 0.5 + 0.026 * S);
    collarPivot.add(coreLens);

    // ---- 2. Optional Stealth Emitter Fins, Sensor Fin & Asymmetric Telemetry Ribbon (Structure Knob) ----
    if (hasStealthNodes) {
        const finPts = [
            [0, -0.036 * S], [0.068 * S, -0.022 * S], [0.088 * S, 0.012 * S], [0.024 * S, 0.036 * S], [0, 0.028 * S]
        ];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const finPivot = markNamedPart(mountPivotAtLocal(`emitter_fin_${side}_pivot`, collarPivot, [sgn * L.yokeW * 0.46, 0.006 * S, 0.010 * S], {
                role: 'emitter_vent', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: side === 'l' ? { y: [-42, 0] } : { y: [0, 42] },
                defaultOpenRatio: openAmount
            }));
            const finOffset = makeOffsetGroup(finPivot, `emitter_fin_${side}_offset`, { rot: [0, sgn * openAmount * 0.58, 0] });
            const finGeo = makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
            const finMesh = makeMesh(`emitter_fin_blade_${side}`, finGeo, matMetal);
            if (side === 'l') finMesh.rotation.y = Math.PI;
            finOffset.add(finMesh);

            const finStrip = makeMesh(`emitter_fin_glow_${side}`, makeRoundedBox(0.048 * S, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.2), matEmissive, false);
            finStrip.position.set(sgn * 0.044 * S, 0.002 * S, 0.002 * S);
            finOffset.add(finStrip);
        }

        // Asymmetric dorsal micro-sensor antenna on anatomical Left (-X)
        const antPts = [
            [-L.yokeW * 0.28, L.yokeH * 0.44, 0.006 * S],
            [-L.yokeW * 0.34, L.yokeH * 0.44 + 0.075 * S, 0.026 * S],
            [-L.yokeW * 0.38, L.yokeH * 0.44 + 0.145 * S, 0.048 * S]
        ];
        collarPivot.add(markNamedPart(makeMesh('sensor_antenna_l', makeTaperedTube(antPts, [0.009 * S, 0.006 * S, 0.0035 * S], 8, 6), matMetal)));
        const antTip = makeMesh('sensor_antenna_tip_l', makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matEmissive, false);
        antTip.position.set(-L.yokeW * 0.38, L.yokeH * 0.44 + 0.148 * S, 0.048 * S);
        collarPivot.add(antTip);

        // Asymmetric skinned optic-weave telemetry ribbon on anatomical Left (-X)
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarPivot, [-L.collarHalfW * 0.72, -0.028 * S, 0.016 * S], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 45], z: [-25, 25] }
        }));
        const ribPts = [
            [0, 0.012 * S, 0],
            [-0.022 * S, -0.14 * S, 0.032 * S],
            [-0.038 * S, -0.30 * S, 0.062 * S],
            [-0.026 * S, -0.46 * S, 0.088 * S]
        ];
        const ribbonRig = makeSkinnedTube('stealth_ribbon_l', ribPts, [L.rRibbon, L.rRibbon * 0.92, L.rRibbon * 0.78, L.rRibbon * 0.45], matCapelet, {
            boneCount: 3, bonePrefix: 'ribbon_', parent: ribbonPivot, pinRoot: true,
            tubularSeg: lodSeg(14, 10), radialSeg: 6, profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1]
        });
        ribbonRig.mesh.receiveShadow = false;
        for (const b of ribbonRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 50], z: [-25, 25] } });
        }
    }

    // ---- 3. Decoupled Skinned Stealth Cloak Mantle & Bifurcated Hem Corners ----
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarPivot, [0, -0.018 * S, 0.014 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-18, 18] },
        defaultOpenRatio: openAmount
    }));
    // Negative X rotation lifts -Y hanging mantle outward toward +Z (away from character back)
    const capeOffset = makeOffsetGroup(capePivot, 'cape_open_offset', { rot: [-openAmount * 0.16, 0, 0] });

    const cloakGeo = makeSubdividedSheet(L.capeW, L.capeLen, L.capeThick, {
        segX: lodSeg(14, 10), segY: lodSeg(16, 12),
        topWidthRatio: 0.72, bottomWidthRatio: 1.24,
        curveZ: 0.072 * S, slopeZ: 0.056 * S,
        wrapCurvX: 1.12, pleatAmp: 0.015 * S, pleatCount: 4, centered: false
    });
    const capeRig = bindAutoSkinByAxis('stealth_cloak_mantle', cloakGeo, matCloak, {
        boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    capeRig.mesh.receiveShadow = false;
    for (const b of capeRig.bones) {
        registerJoint(b, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Layered Upper Ballistic Capelet (stepped +0.014 * S outward in +Z for zero Z-fighting)
    const capeletGeo = makeSubdividedSheet(L.capeW * 0.96, L.capeletLen, 0.012 * S, {
        segX: lodSeg(12, 8), segY: lodSeg(8, 6),
        topWidthRatio: 0.78, bottomWidthRatio: 1.12,
        curveZ: 0.044 * S, slopeZ: 0.036 * S,
        wrapCurvX: 1.05, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const capeletMesh = markNamedPart(makeMesh('stealth_capelet_overlay', capeletGeo, matCapelet));
    capeletMesh.position.set(0, 0.006 * S, 0.016 * S);
    capeletMesh.receiveShadow = false;
    capeRig.bones[0].add(capeletMesh);

    // Dorsal Spine Conduit Nodes & Localized Optic Strips mounted on cape_1_bone & cape_2_bone
    const spineNodeTop = makeMesh('spine_conduit_upper', makeRoundedBox(0.054 * S, 0.082 * S, 0.022 * S, 0.007 * S, 2, 2.4), matMetal);
    spineNodeTop.position.set(0, -L.capeLen * 0.14, 0.048 * S);
    const spineGlowTop = makeMesh('spine_optic_upper', makeRoundedBox(0.014 * S, 0.056 * S, 0.008 * S, 0.002 * S, 2, 2.0), matEmissive, false);
    spineGlowTop.position.set(0, 0, 0.012 * S);
    spineNodeTop.add(spineGlowTop);
    capeRig.bones[0].add(spineNodeTop);

    const spineNodeMid = makeMesh('spine_conduit_mid', makeRoundedBox(0.044 * S, 0.072 * S, 0.018 * S, 0.006 * S, 2, 2.4), matTrim);
    spineNodeMid.position.set(0, -L.capeLen * 0.12, 0.058 * S);
    const spineGlowMid = makeMesh('spine_optic_mid', makeRoundedBox(0.012 * S, 0.044 * S, 0.007 * S, 0.002 * S, 2, 2.0), matEmissive, false);
    spineGlowMid.position.set(0, 0, 0.010 * S);
    spineNodeMid.add(spineGlowMid);
    capeRig.bones[1].add(spineNodeMid);

    // Bifurcated Hem Stabilizer Corners (Back-Mount Handedness: -X = _l_, +X = _r_) under cape_2_bone
    const hemPlatePts = [
        [-0.036 * S, 0.034 * S], [0.036 * S, 0.034 * S], [0.024 * S, -0.042 * S], [-0.024 * S, -0.042 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${side}_bone`, capeRig.bones[1], [sgn * L.capeW * 0.42, -L.capeLen * 0.28, 0.034 * S], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 48], z: [-24, 24] }
        }));
        const hemWeight = makeMesh(`hem_stabilizer_${side}`, makeBeveledExtrude(hemPlatePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matMetal);
        const hemGlow = makeMesh(`hem_optic_strip_${side}`, makeRoundedBox(0.012 * S, 0.044 * S, 0.006 * S, 0.002 * S, 2, 2.0), matEmissive, false);
        hemGlow.position.set(0, -0.004 * S, 0.009 * S);
        hemBone.add(hemWeight, hemGlow);
    }

    // ---- 4. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_collar_yoke', type: 'box', parentNode: collarPivot,
        center: [0, L.archLiftY * 0.35, 0], halfExtents: [L.collarHalfW * 0.96, 0.11 * S, 0.08 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.capeLen * 0.22, 0.04 * S], halfExtents: [L.capeW * 0.44, L.capeLen * 0.24, 0.05 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_lower', type: 'box', parentNode: capeRig.bones[1],
        center: [0, -L.capeLen * 0.24, 0.05 * S], halfExtents: [L.capeW * 0.54, L.capeLen * 0.26, 0.05 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            cloakLength: Number(L.capeLen.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4)),
            backClearZ: Number(L.backClearZ.toFixed(4))
        }
    });
}