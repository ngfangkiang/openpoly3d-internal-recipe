// Asset: glimmer_invisibility_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Host-Envelope-Aware Skinned Cloak

export const meta = {
    id: 'glimmer_invisibility_cloak',
    name: 'Glimmer Invisibility Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'stealth_shroud', 'flowing_cape'],
    sceneTags: ['cape_gear', 'cloak', 'invisibility', 'magic', 'stealth', 'wearable', 'back_mount', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'starlight_veil', options: ['starlight_veil', 'moonmist_silver', 'twilight_prism'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        cloakLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Starlight Veil', values: { colorway: 'starlight_veil', pauldronsTier: 1, cloakLength: 1.0, openAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Short Cloak', values: { colorway: 'moonmist_silver', pauldronsTier: 1, cloakLength: 0.75, openAmount: 0.0, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Grand Shroud', values: { colorway: 'twilight_prism', pauldronsTier: 3, cloakLength: 1.25, openAmount: 0.4, hasRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Phase Shimmer', values: { colorway: 'starlight_veil', pauldronsTier: 2, cloakLength: 1.1, openAmount: 0.6, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Moonmist Mantle', values: { colorway: 'moonmist_silver', pauldronsTier: 2, cloakLength: 0.9, openAmount: 0.2, hasRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['astral_hood_cowl', 'moonlight_lantern_pack', 'starlight_spell_tome', 'shadowstep_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, makeBonePivot, makeBoneOffset, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, bindAutoSkinByAxis, makeSkinnedTube,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['starlight_veil', 'moonmist_silver', 'twilight_prism'], 'starlight_veil');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const cloakLength = clamp(options.cloakLength, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, cloakLength, openAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        starlight_veil: {
            cloth: '#263859',
            velvet: '#1B253A',
            shimmer: '#8FD3F4',
            metal: '#C8D6E5',
            trim: '#465A7E',
            core: '#00E5FF'
        },
        moonmist_silver: {
            cloth: '#58677A',
            velvet: '#394252',
            shimmer: '#DCEAF7',
            metal: '#D4A24C',
            trim: '#7D8FA3',
            core: '#8FD3F4'
        },
        twilight_prism: {
            cloth: '#3D2B56',
            velvet: '#251838',
            shimmer: '#C79BFF',
            metal: '#D4A24C',
            trim: '#5E4380',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.starlight_veil;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.21 * S, (clr.collarHalfW || 0.23) * S),
        shoulderArchY: Math.max(0.065 * S, (clr.shoulderArchLiftY || 0.075) * S),
        pauldronY: (clr.pauldronClearY || 0.035) * S,
        backClearZ: Math.max(0.048 * S, (clr.backClearZ || 0.055) * S),
        cloakW: Math.max(0.56 * S, ((clr.collarHalfW || 0.23) * 2.35) * S),
        cloakH: 0.96 * S * cloakLength,
        mantleH: 0.25 * S * (0.85 + 0.15 * cloakLength),
        rBrooch: 0.056 * S,
        rSigil: 0.068 * S,
        rGem: 0.032 * S
    });

    const matCloak = makeMat('mat_cloak_veil', 'cloth_accent', {
        color: pal.cloth, roughness: 0.72, metalness: 0.06, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matVelvet = makeMat('mat_collar_velvet', 'secondary_trim', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrimCloth = makeMat('mat_cloak_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.56, metalness: 0.08, microKind: 'cloth_fold'
    });
    const matShimmer = makeMat('mat_spectral_shimmer', 'glass_clear', {
        color: pal.shimmer, roughness: 0.14, metalness: 0.22,
        transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.55 : 0.12,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matMetal = makeMat('mat_filigree_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_prism_core', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_arcane_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#182238';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#DCEAF7';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.68, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOut * 0.56);
        ctx.lineTo(cx + rOut * 0.18, cy - rOut * 0.18);
        ctx.lineTo(cx + rOut * 0.56, cy);
        ctx.lineTo(cx + rOut * 0.18, cy + rOut * 0.18);
        ctx.lineTo(cx, cy + rOut * 0.56);
        ctx.lineTo(cx - rOut * 0.18, cy + rOut * 0.18);
        ctx.lineTo(cx - rOut * 0.56, cy);
        ctx.lineTo(cx - rOut * 0.18, cy - rOut * 0.18);
        ctx.closePath();
        ctx.fill();

        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const px = cx + Math.cos(ang) * rOut * 0.78;
            const py = cy + Math.sin(ang) * rOut * 0.78;
            ctx.fillStyle = '#FFF6E5';
            ctx.beginPath();
            ctx.arc(px, py, w * 0.016, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.34, metalness: 0.25,
        emissive: pal.core, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.starlight_veil;
        if (matByName.mat_cloak_veil) matByName.mat_cloak_veil.color.set(p.cloth);
        if (matByName.mat_collar_velvet) matByName.mat_collar_velvet.color.set(p.velvet);
        if (matByName.mat_cloak_trim) matByName.mat_cloak_trim.color.set(p.trim);
        if (matByName.mat_filigree_metal) matByName.mat_filigree_metal.color.set(p.metal);
        if (matByName.mat_spectral_shimmer) {
            matByName.mat_spectral_shimmer.color.set(p.shimmer);
            setDayEmissive(matByName.mat_spectral_shimmer, p.core, 0.12);
            setNightEmissive(matByName.mat_spectral_shimmer, p.core, 0.55);
        }
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(p.core);
            setDayEmissive(matByName.mat_prism_core, p.core, 0.32);
            setNightEmissive(matByName.mat_prism_core, p.core, 1.45);
        }
        if (matByName.mat_arcane_sigil) {
            setDayEmissive(matByName.mat_arcane_sigil, p.core, 0.14);
            setNightEmissive(matByName.mat_arcane_sigil, p.core, 0.85);
        }
    });

    // 1. Rigid-Soft Decoupled Collar Clasp Pivot (Zeroed Rest Pose)
    const collarClaspPivot = markNamedPart(makeBonePivot('collar_clasp_pivot', animGroup, [0, L.pauldronY, 0], {
        role: 'collar_clasp', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));
    const collarOffset = makeOffsetGroup(collarClaspPivot, 'collar_clasp_offset', { rot: [openAmount * 0.10, 0, 0] });

    // Mounting Pad flush at z = 0 facing -Z
    const mountPad = markNamedPart(makeMesh(
        'collar_mount_pad',
        makeRoundedBox(0.18 * S, 0.12 * S, 0.028 * S, 0.009 * S, 2, 2.4),
        matVelvet
    ));
    mountPad.position.set(0, 0, 0.014 * S);
    collarOffset.add(mountPad);

    // Sculpted High-Arch Padded Velvet Collar Yoke clearing pauldronsTier 1..3
    const yokePts = [
        [-L.collarHalfW * 0.96, L.shoulderArchY * 0.25, -0.028 * S],
        [-L.collarHalfW * 0.72, L.shoulderArchY * 0.95, L.backClearZ * 0.45],
        [-L.collarHalfW * 0.34, L.shoulderArchY * 1.08, L.backClearZ * 0.88],
        [0, L.shoulderArchY * 1.02, L.backClearZ * 0.96],
        [L.collarHalfW * 0.34, L.shoulderArchY * 1.08, L.backClearZ * 0.88],
        [L.collarHalfW * 0.72, L.shoulderArchY * 0.95, L.backClearZ * 0.45],
        [L.collarHalfW * 0.96, L.shoulderArchY * 0.25, -0.028 * S]
    ];
    const yokeRadii = [0.026 * S, 0.034 * S, 0.038 * S, 0.040 * S, 0.038 * S, 0.034 * S, 0.026 * S];
    const collarYoke = markNamedPart(makeMesh(
        'collar_yoke_arch',
        makeTaperedTube(yokePts, yokeRadii, 20, 10, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0] }),
        matVelvet
    ));
    collarOffset.add(collarYoke);

    // Metallic Filigree Collar Trim Arch stepped cleanly above yoke
    const trimPts = yokePts.map(([x, y, z]) => [x * 0.96, y + 0.022 * S, z + 0.014 * S]);
    const collarTrimArch = makeMesh(
        'collar_filigree_arch',
        makeTaperedTube(trimPts, [0.010 * S, 0.014 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.010 * S], 18, 8),
        matMetal
    );
    collarOffset.add(collarTrimArch);

    // Folded-Back Resting Hood Cowl (signature invisibility cloak silhouette)
    const hoodPts = [
        [-L.collarHalfW * 0.56, L.shoulderArchY * 0.88, L.backClearZ * 0.85],
        [-L.collarHalfW * 0.34, L.shoulderArchY * 1.24, L.backClearZ * 1.48],
        [0, L.shoulderArchY * 1.32, L.backClearZ * 1.92],
        [L.collarHalfW * 0.34, L.shoulderArchY * 1.24, L.backClearZ * 1.48],
        [L.collarHalfW * 0.56, L.shoulderArchY * 0.88, L.backClearZ * 0.85]
    ];
    const hoodFoldOuter = markNamedPart(makeMesh(
        'resting_hood_fold',
        makeTaperedTube(hoodPts, [0.024 * S, 0.044 * S, 0.056 * S, 0.044 * S, 0.024 * S], 16, 10, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0] }),
        matCloak
    ));
    const hoodTailPeak = makeMesh(
        'resting_hood_peak',
        makeSmoothBlob(0.054 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: 1.45, scaleY: 0.62, scaleZ: 1.35, seed: 41 }),
        matTrimCloth
    );
    hoodTailPeak.position.set(0, L.shoulderArchY * 1.05, L.backClearZ * 1.65);
    hoodTailPeak.rotation.x = 0.32;
    collarOffset.add(hoodFoldOuter, hoodTailPeak);

    // Sculpted Upper Shoulder Mantle Capelet (stepped proud of main cloak)
    const mantleGeo = makeSubdividedSheet(L.cloakW * 0.86, L.mantleH, 0.010 * S, {
        segX: 8, segY: 5, topWidthRatio: 0.68, bottomWidthRatio: 1.18,
        curveZ: 0.036 * S, slopeZ: 0.018 * S, wrapCurvX: 1.05, pleatAmp: 0.010 * S, pleatCount: 4, centered: false
    });
    const mantleMesh = markNamedPart(makeMesh('collar_mantle_drape', mantleGeo, matTrimCloth));
    mantleMesh.position.set(0, L.shoulderArchY * 0.72, L.backClearZ + 0.022 * S);
    collarOffset.add(mantleMesh);

    // Left (-X) & Right (+X) Shoulder Clasp Guards + Asymmetric Right Moon-Sigil Pin
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const guard = markNamedPart(makeMesh(
            `shoulder_clasp_${side}`,
            makeCurvedPatch(0.105 * S, 0.072 * S, 0.014 * S, 0.85, 0.35, { segX: 6, segY: 5, oval: 0.6 }),
            matMetal
        ));
        guard.position.set(sgn * L.collarHalfW * 0.84, L.shoulderArchY * 0.72, L.backClearZ * 0.56);
        guard.rotation.set(0.28, sgn * 0.58, -sgn * 0.24);
        collarOffset.add(guard);

        const pinStud = makeMesh(
            `collar_pin_${side}`,
            makeLatheProfile([
                [0, 0], [0.020 * S, 0], [0.024 * S, 0.008 * S], [0.018 * S, 0.018 * S], [0, 0.022 * S]
            ], 10),
            matMetal
        );
        pinStud.position.set(sgn * L.collarHalfW * 0.82, L.shoulderArchY * 0.76, L.backClearZ * 0.68);
        pinStud.rotation.set(Math.PI * 0.42, 0, -sgn * 0.38);
        collarOffset.add(pinStud);

        const pinGem = makeMesh(
            `collar_pin_gem_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)),
            matCore,
            false
        );
        pinGem.position.set(sgn * L.collarHalfW * 0.84, L.shoulderArchY * 0.78, L.backClearZ * 0.86);
        collarOffset.add(pinGem);
    }

    // Asymmetric Right (+X) Crescent Moon Brooch Accent
    const moonPts = [
        [0, 0.034 * S], [0.024 * S, 0.024 * S], [0.032 * S, 0], [0.022 * S, -0.026 * S],
        [0, -0.034 * S], [0.012 * S, -0.016 * S], [0.016 * S, 0], [0.012 * S, 0.016 * S]
    ];
    const moonPinR = markNamedPart(makeMesh(
        'shoulder_moon_pin_r',
        makeBeveledExtrude(moonPts, 0.010 * S, 0.003 * S, { bevelSegments: 2 }),
        matMetal
    ));
    moonPinR.position.set(L.collarHalfW * 0.64, L.shoulderArchY * 0.52, L.backClearZ + 0.034 * S);
    moonPinR.rotation.set(0.18, 0.32, -0.25);
    collarOffset.add(moonPinR);

    // Central Dorsal Brooch Housing + Energy Core Pivot (core_pivot)
    const broochBezel = markNamedPart(makeMesh(
        'dorsal_brooch_frame',
        makeLatheProfile([
            [0, 0], [L.rBrooch * 0.92, 0], [L.rBrooch, 0.010 * S],
            [L.rBrooch * 0.84, 0.022 * S], [L.rBrooch * 0.58, 0.022 * S], [0, 0.012 * S]
        ], 8),
        matMetal
    ));
    broochBezel.position.set(0, L.shoulderArchY * 0.68, L.backClearZ + 0.034 * S);
    broochBezel.rotation.x = Math.PI * 0.5;
    collarOffset.add(broochBezel);

    const corePivot = markNamedPart(makeBonePivot('core_pivot', collarClaspPivot, [0, L.shoulderArchY * 0.68, L.backClearZ + 0.056 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh(
        'cloak_prism_core',
        makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)),
        matCore,
        false
    );
    coreGem.scale.set(0.85, 1.25, 0.68);
    corePivot.add(coreGem);

    // Lower Dorsal Arcane Sigil Medallion + 512px Circular Decal
    const sigilPlate = markNamedPart(makeMesh(
        'dorsal_sigil_plate',
        makeLatheProfile([
            [0, 0], [L.rSigil * 0.94, 0], [L.rSigil, 0.008 * S],
            [L.rSigil * 0.92, 0.016 * S], [0, 0.016 * S]
        ], 16),
        matMetal
    ));
    sigilPlate.position.set(0, L.shoulderArchY * 0.68 - 0.135 * S, L.backClearZ + 0.042 * S);
    sigilPlate.rotation.x = Math.PI * 0.5;
    collarOffset.add(sigilPlate);

    mountSurfaceDecal('dorsal_sigil_decal', sigilPlate, matSigilDecal, [L.rSigil * 1.62, L.rSigil * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: collarOffset
    });

    // 2. Main Skinned Cloak Hierarchy (cape_pivot -> cape_1..3_bone -> cape_hem_l/r_bone)
    const capePivot = markNamedPart(makeBonePivot('cape_pivot', collarClaspPivot, [0, L.shoulderArchY * 0.52, L.backClearZ], {
        role: 'cape_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));
    const capeHost = makeBoneOffset(capePivot, 'cape_billow_offset', [openAmount * 0.48, 0, 0], [0, 0, 0], { isPreview: true });

    const cloakGeo = makeSubdividedSheet(L.cloakW, L.cloakH, 0.012 * S, {
        segX: 10, segY: 14, topWidthRatio: 0.68, bottomWidthRatio: 1.42,
        curveZ: 0.072 * S, slopeZ: 0.042 * S, wrapCurvX: 0.85,
        pleatAmp: 0.018 * S, pleatCount: 5, centered: false
    });
    const capeRig = bindAutoSkinByAxis('cloak_drape_main', cloakGeo, matCloak, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeHost, shadow: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Translucent Spectral Shimmer Over-Veil Panel attached to cape_1_bone (stepped +Z proud, zero Z-fighting)
    const shimmerVeilGeo = makeSubdividedSheet(L.cloakW * 0.78, L.cloakH * 0.44, 0.006 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.76, bottomWidthRatio: 1.24,
        curveZ: 0.032 * S, slopeZ: 0.020 * S, wrapCurvX: 0.72,
        pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const shimmerVeilUpper = markNamedPart(makeMesh('cloak_glimmer_veil_upper', shimmerVeilGeo, matShimmer, false));
    shimmerVeilUpper.position.set(0, -0.06 * S, 0.030 * S);
    capeRig.bones[0].add(shimmerVeilUpper);

    // Floating Spectral Glimmer Motes along mid/lower cloak (allowFloat = true)
    const motePositions = [
        [-0.14 * S, -L.cloakH * 0.14, 0.078 * S, 0.016 * S],
        [0.16 * S, -L.cloakH * 0.22, 0.084 * S, 0.014 * S],
        [-0.04 * S, -L.cloakH * 0.18, 0.092 * S, 0.018 * S]
    ];
    motePositions.forEach(([mx, my, mz, rMote], idx) => {
        const mote = makeMesh(
            `glimmer_mote_${idx + 1}`,
            makeFaceted(new THREE.OctahedronGeometry(rMote, 0)),
            matShimmer,
            false
        );
        mote.position.set(mx, my, mz);
        mote.rotation.set(rand() * 0.4, rand() * 0.6, rand() * 0.4);
        mote.userData.allowFloat = true;
        capeRig.bones[1].add(mote);
    });

    // Bifurcated Hem Corner Bones (-X = Left, +X = Right) under cape_2_bone
    const hemBoneSpecs = [
        { side: 'l', sgn: -1 },
        { side: 'r', sgn: 1 }
    ];
    for (const { side, sgn } of hemBoneSpecs) {
        const hemBone = markNamedPart(makeBonePivot(
            `cape_hem_${side}_bone`,
            capeRig.bones[1],
            [sgn * L.cloakW * 0.46, -L.cloakH * 0.30, 0.042 * S],
            { role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] } }
        ));

        const hemShimmerFin = makeMesh(
            `cape_hem_shimmer_${side}`,
            makeCurvedPatch(0.14 * S, 0.22 * S, 0.008 * S, 0.45, 0.25, { segX: 5, segY: 6, oval: 0.45 }),
            matShimmer,
            false
        );
        hemShimmerFin.position.set(sgn * 0.03 * S, -0.09 * S, 0.014 * S);
        hemShimmerFin.rotation.z = sgn * 0.18;
        hemBone.add(hemShimmerFin);

        const hemWeight = makeMesh(
            `cape_hem_weight_${side}`,
            makeLatheProfile([
                [0, 0], [0.014 * S, 0.012 * S], [0.018 * S, 0.028 * S],
                [0.010 * S, 0.048 * S], [0, 0.056 * S]
            ], 8),
            matMetal
        );
        hemWeight.position.set(sgn * 0.045 * S, -0.18 * S, 0.016 * S);
        hemWeight.rotation.x = Math.PI;
        hemBone.add(hemWeight);

        const hemGem = makeMesh(
            `cape_hem_gem_${side}`,
            makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)),
            matCore,
            false
        );
        hemGem.position.set(sgn * 0.045 * S, -0.228 * S, 0.016 * S);
        hemBone.add(hemGem);
    }

    // 3. Optional Asymmetric Left (-X) Skinned Shimmer Ribbon (Structure Knob: hasRibbon)
    if (hasRibbon) {
        const ribbonPivot = markNamedPart(makeBonePivot(
            'ribbon_l_pivot',
            collarClaspPivot,
            [-L.collarHalfW * 0.86, L.shoulderArchY * 0.58, L.backClearZ * 0.86],
            { role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] } }
        ));
        const ribbonHost = makeBoneOffset(ribbonPivot, 'ribbon_l_offset', [openAmount * 0.35, 0, -openAmount * 0.12], [0, 0, 0], { isPreview: true });
        const ribLen = L.cloakH * 0.68;
        const ribPts = [
            [0, 0, 0],
            [-0.045 * S, -ribLen * 0.32, 0.045 * S],
            [-0.085 * S, -ribLen * 0.66, 0.072 * S],
            [-0.062 * S, -ribLen, 0.095 * S]
        ];
        const ribbonRig = makeSkinnedTube(
            'shimmer_ribbon_l',
            ribPts,
            [0.026 * S, 0.032 * S, 0.028 * S, 0.014 * S],
            matTrimCloth,
            {
                boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonHost, pinRoot: true,
                profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1], shadow: true
            }
        );
        ribbonRig.mesh.receiveShadow = false;
        markNamedPart(ribbonRig.mesh);

        for (const rb of ribbonRig.bones) {
            registerJoint(rb, {
                role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-25, 25] }
            });
        }

        const charmCap = makeMesh(
            'ribbon_charm_cap_l',
            makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.020 * S], [0, 0.024 * S]], 8),
            matMetal
        );
        charmCap.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        charmCap.rotation.x = Math.PI;
        ribbonRig.tipBone.add(charmCap);

        const charmGem = makeMesh(
            'ribbon_charm_gem_l',
            makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)),
            matCore,
            false
        );
        charmGem.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1] - 0.032 * S, ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(charmGem);
    }

    // 4. Mandatory Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_collar_yoke', type: 'box', parentNode: collarClaspPivot,
        center: [0, L.shoulderArchY * 0.72, L.backClearZ * 0.75],
        halfExtents: [L.collarHalfW * 1.02, 0.095 * S, 0.095 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.cloakH * 0.24, 0.032 * S],
        halfExtents: [L.cloakW * 0.44, L.cloakH * 0.26, 0.055 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_cloak_lower', type: 'box', parentNode: capeRig.bones[2],
        center: [0, -L.cloakH * 0.14, 0.038 * S],
        halfExtents: [L.cloakW * 0.56, L.cloakH * 0.22, 0.065 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            cloakLength: Number(L.cloakH.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4))
        }
    });
}