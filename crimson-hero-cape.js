// Asset: crimson_hero_cape | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Pivot: attach-point (locked)
// Rigid-soft decoupled royal red cape with pauldron-aware collar arch, skinned drape, and asymmetric clasp.

export const meta = {
    id: 'crimson_hero_cape',
    name: 'Crimson Hero Cape',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_cloth', 'asymmetric_clasp'],
    sceneTags: ['cape', 'red_cape', 'wearable', 'hero', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_royal', options: ['crimson_royal', 'scarlet_vanguard', 'velvet_ember'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        capeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Royal', values: { colorway: 'crimson_royal', pauldronsTier: 2, capeLength: 1.0, openAmount: 0.0, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Scout Mantle', values: { colorway: 'scarlet_vanguard', pauldronsTier: 1, capeLength: 0.75, openAmount: 0.0, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Cloak', values: { colorway: 'crimson_royal', pauldronsTier: 3, capeLength: 1.25, openAmount: 0.2, hasRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Wind Billow', values: { colorway: 'velvet_ember', pauldronsTier: 2, capeLength: 1.05, openAmount: 0.6, hasRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Sweep', values: { colorway: 'scarlet_vanguard', pauldronsTier: 1, capeLength: 1.15, openAmount: 0.4, hasRibbon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'paladin_helm', 'aegis_kite_shield', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeBeveledExtrude,
        makeSubdividedSheet, makeCurvedPatch, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_royal', 'scarlet_vanguard', 'velvet_ember'], 'crimson_royal');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const capeLength = clamp(options.capeLength, 0.75, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, capeLength, openAmount, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        crimson_royal: { cloth: '#C93B4B', lining: '#7D1E2E', leather: '#5A3A22', hardware: '#D4A24C', core: '#FF9E2C' },
        scarlet_vanguard: { cloth: '#D9383A', lining: '#521822', leather: '#473020', hardware: '#B8C4D0', core: '#FF3B6B' },
        velvet_ember: { cloth: '#9E1F32', lining: '#451220', leather: '#3E2723', hardware: '#D4A24C', core: '#FF6D3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_royal;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.22, clr.collarHalfW || 0.24) * S,
        shoulderArchLiftY: Math.max(0.045, clr.shoulderArchLiftY || 0.055) * S,
        backClearZ: Math.max(0.042, clr.backClearZ || 0.048) * S,
        capeLen: 0.96 * S * capeLength,
        capeBaseW: Math.max(0.46, (clr.collarHalfW || 0.24) * 2.15) * S,
        collarHeight: 0.13 * S,
        mantleDrop: 0.21 * S,
        rBrooch: 0.042 * S,
        rStud: 0.026 * S,
        rRivet: 0.010 * S
    });

    const matCloth = makeMat('mat_cape_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', side: THREE.DoubleSide, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.02
    });
    const matLining = makeMat('mat_cape_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.78, metalness: 0.03,
        microKind: 'cloth', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_collar_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.70, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.15,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_cape_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#7D1E2E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.14) * r * 0.28, cy + Math.sin(ang - 0.14) * r * 0.28);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx.lineTo(cx + Math.cos(ang + 0.14) * r * 0.28, cy + Math.sin(ang + 0.14) * r * 0.28);
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_royal;
        if (matByName.mat_cape_cloth) matByName.mat_cape_cloth.color.set(p.cloth);
        if (matByName.mat_cape_lining) matByName.mat_cape_lining.color.set(p.lining);
        if (matByName.mat_collar_leather) matByName.mat_collar_leather.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_clasp_gem) {
            matByName.mat_clasp_gem.color.set(p.core);
            setDayEmissive(matByName.mat_clasp_gem, p.core, 0.22);
            setNightEmissive(matByName.mat_clasp_gem, p.core, 1.45);
        }
        if (matByName.mat_cape_crest_decal) {
            setNightEmissive(matByName.mat_cape_crest_decal, p.core, 0.75);
        }
    });

    // Rigid mounting pad anchored at z = 0 facing -Z (host back)
    const mountPad = markNamedPart(makeMesh('collar_mount_pad', makeRoundedBox(0.18 * S, 0.11 * S, 0.026 * S, 0.008 * S, 2, 2.4), matLeather));
    mountPad.position.set(0, 0.01 * S, 0.013 * S);
    animGroup.add(mountPad);

    // Rigid collar clasp pivot (decoupled from soft cape drape)
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.shoulderArchLiftY * 0.45, L.backClearZ], {
        role: 'cape_collar', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    // Structural bridge embedding mountPad into collarClaspPivot
    const mountBridge = makeMesh('collar_mount_bridge', makeRoundedBox(0.13 * S, 0.072 * S, L.backClearZ + 0.022 * S, 0.010 * S, 2, 2.4), matHardware);
    mountBridge.position.set(0, -L.shoulderArchLiftY * 0.22, -L.backClearZ * 0.5);
    collarClaspPivot.add(mountBridge);

    // Pauldron-clearing sculpted shoulder arch (spans >= clr.collarHalfW * 2)
    const archPts = [
        [-L.collarHalfW * 1.04, -0.025 * S, -0.045 * S],
        [-L.collarHalfW * 0.72, L.shoulderArchLiftY * 0.92, -0.005 * S],
        [0, L.shoulderArchLiftY * 0.65, 0.022 * S],
        [L.collarHalfW * 0.72, L.shoulderArchLiftY * 0.92, -0.005 * S],
        [L.collarHalfW * 1.04, -0.025 * S, -0.045 * S]
    ];
    const collarArch = markNamedPart(makeMesh('collar_arch_bar', makeTaperedTube(archPts, [0.020 * S, 0.024 * S, 0.026 * S, 0.024 * S, 0.020 * S], 18, 8, { profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0] }), matHardware));
    collarClaspPivot.add(collarArch);

    // Left (-X) and Right (+X) leather shoulder saddle pads
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const pad = makeMesh(`collar_pad_${tag}`, makeRoundedBox(0.11 * S, 0.032 * S, 0.088 * S, 0.010 * S, 2, 2.4), matLeather);
        pad.position.set(sgn * L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.68, -0.014 * S);
        pad.rotation.set(0.12, -sgn * 0.22, -sgn * 0.34);
        collarClaspPivot.add(pad);
    }

    // Dramatic high-backed standing royal collar
    const standingCollarPts = [
        [-L.collarHalfW * 0.76, 0.02 * S, -0.022 * S],
        [-L.collarHalfW * 0.48, 0.075 * S, 0.028 * S],
        [0, L.collarHeight, 0.052 * S],
        [L.collarHalfW * 0.48, 0.075 * S, 0.028 * S],
        [L.collarHalfW * 0.76, 0.02 * S, -0.022 * S]
    ];
    const standingCollar = markNamedPart(makeMesh('cape_standing_collar', makeTaperedTube(standingCollarPts, [0.016 * S, 0.042 * S, 0.058 * S, 0.042 * S, 0.016 * S], 18, 8, { profile: 'ribbon', aspect: 1.9, normalHint: [0, 1, 0] }), matLining));
    collarClaspPivot.add(standingCollar);

    const collarRimTrim = makeMesh('collar_rim_trim', makeTaperedTube([
        [-L.collarHalfW * 0.74, 0.032 * S, -0.018 * S],
        [-L.collarHalfW * 0.46, 0.112 * S, 0.036 * S],
        [0, L.collarHeight + 0.052 * S, 0.062 * S],
        [L.collarHalfW * 0.46, 0.112 * S, 0.036 * S],
        [L.collarHalfW * 0.74, 0.032 * S, -0.018 * S]
    ], [0.008 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.008 * S], 16, 6), matHardware);
    collarClaspPivot.add(collarRimTrim);

    // Sculpted upper shoulder mantle yoke (overlaps cape top by +0.014*S in +Z, zero Z-fighting)
    const mantleGeo = makeCurvedPatch(L.collarHalfW * 1.95, L.mantleDrop, 0.018 * S, 0.48, 0.24, { segX: 12, segY: 8, oval: 0.35 });
    const mantleMesh = markNamedPart(makeMesh('cape_mantle_yoke', mantleGeo, matLining));
    mantleMesh.position.set(0, -L.mantleDrop * 0.36 + 0.018 * S, 0.048 * S);
    mantleMesh.rotation.x = -0.18;
    collarClaspPivot.add(mantleMesh);

    // Upper mantle brass border trim
    const yokeTrim = makeMesh('mantle_hem_trim', makeTaperedTube([
        [-L.collarHalfW * 0.88, -L.mantleDrop * 0.62, 0.018 * S],
        [-L.collarHalfW * 0.45, -L.mantleDrop * 0.80, 0.068 * S],
        [0, -L.mantleDrop * 0.86, 0.086 * S],
        [L.collarHalfW * 0.45, -L.mantleDrop * 0.80, 0.068 * S],
        [L.collarHalfW * 0.88, -L.mantleDrop * 0.62, 0.018 * S]
    ], [0.008 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.008 * S], 16, 6), matHardware);
    collarClaspPivot.add(yokeTrim);

    // Heraldic back crest medallion + circular canvas decal
    const crestPts = [
        [0, -0.072 * S], [0.056 * S, -0.025 * S], [0.062 * S, 0.045 * S],
        [0, 0.064 * S], [-0.062 * S, 0.045 * S], [-0.056 * S, -0.025 * S]
    ];
    const crestPlate = markNamedPart(makeMesh('heraldic_crest_plate', makeBeveledExtrude(crestPts, 0.016 * S, 0.004 * S, { cornerRadius: 0.008 * S }), matHardware));
    crestPlate.position.set(0, -0.055 * S, 0.064 * S);
    crestPlate.rotation.x = -0.16;
    collarClaspPivot.add(crestPlate);
    mountSurfaceDecal('cape_crest_emblem', crestPlate, matCrestDecal, [0.092 * S, 0.092 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: collarClaspPivot
    });

    // Asymmetric Hero Left Shoulder Brooch (-X = anatomical Left in socket_back_mount space)
    const broochPos = [-L.collarHalfW * 0.94, 0.005 * S, -0.022 * S];
    const broochProfile = [
        [0, 0], [L.rBrooch * 0.95, 0], [L.rBrooch * 1.08, 0.008 * S],
        [L.rBrooch * 0.82, 0.018 * S], [L.rBrooch * 0.56, 0.022 * S], [0, 0.020 * S]
    ];
    const broochBezel = markNamedPart(makeMesh('brooch_bezel_l', makeLatheProfile(broochProfile, 16), matHardware));
    broochBezel.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochBezel.rotation.set(Math.PI * 0.5, 0, 0.35);
    collarClaspPivot.add(broochBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [broochPos[0] - 0.006 * S, broochPos[1], broochPos[2] + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const broochGem = makeMesh('brooch_gem_l', makeFaceted(new THREE.OctahedronGeometry(L.rBrooch * 0.52, 0)), matGem, false);
    broochGem.scale.set(1.0, 1.0, 0.58);
    corePivot.add(broochGem);

    const broochPin = makeMesh('brooch_pin_bar_l', makeRoundedBox(L.rBrooch * 2.1, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.3), matHardware);
    broochPin.position.set(broochPos[0], broochPos[1] + 0.002 * S, broochPos[2] + 0.010 * S);
    broochPin.rotation.z = 0.24;
    collarClaspPivot.add(broochPin);

    // Counter-side Right Shoulder Stud (+X = anatomical Right, smaller for macro asymmetry)
    const studPos = [L.collarHalfW * 0.94, 0.005 * S, -0.022 * S];
    const studProfile = [
        [0, 0], [L.rStud, 0], [L.rStud * 0.92, 0.012 * S], [L.rStud * 0.45, 0.020 * S], [0, 0.022 * S]
    ];
    const claspStudR = markNamedPart(makeMesh('clasp_stud_r', makeLatheProfile(studProfile, 12), matHardware));
    claspStudR.position.set(studPos[0], studPos[1], studPos[2]);
    claspStudR.rotation.set(Math.PI * 0.5, 0, -0.35);
    collarClaspPivot.add(claspStudR);

    // Chunky brass cape chain looping between Left Brooch and Right Stud
    const chainPts = [
        [broochPos[0] + 0.025 * S, broochPos[1] - 0.008 * S, broochPos[2] + 0.010 * S],
        [-L.collarHalfW * 0.45, -0.068 * S, 0.056 * S],
        [0, -0.095 * S, 0.080 * S],
        [L.collarHalfW * 0.45, -0.068 * S, 0.056 * S],
        [studPos[0] - 0.020 * S, studPos[1] - 0.008 * S, studPos[2] + 0.010 * S]
    ];
    const claspChain = markNamedPart(makeMesh('clasp_chain_drape', makeTaperedTube(chainPts, 0.011 * S, 16, 6), matHardware));
    collarClaspPivot.add(claspChain);

    // 4 chunky yoke rivets (1.5x vinyl hardware scale)
    for (let i = 0; i < 4; i++) {
        const u = -0.68 + i * 0.453;
        const rivet = makeMesh(`yoke_rivet_${i + 1}`, makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.008 * S], [0, 0.010 * S]], 8), matHardware);
        rivet.position.set(u * L.collarHalfW, -0.012 * S + (rand() - 0.5) * 0.003 * S, 0.055 * S - Math.abs(u) * 0.026 * S);
        rivet.rotation.x = Math.PI * 0.5 - 0.16;
        collarClaspPivot.add(rivet);
    }

    // Soft skinned cape root pivot (embedded >= 0.015m inside collar)
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, -0.008 * S, 0.018 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    // Sink openAmount billow into offset group so cape_pivot stays strictly zeroed
    const capeOffset = makeOffsetGroup(capePivot, 'cape_billow_offset', { rot: [-openAmount * 0.34, 0, 0] });

    // Sculpted subdivided cape sheet (centered: false anchors top hem at y = 0; +Z drapes away from host back)
    const capeGeo = makeSubdividedSheet(L.capeBaseW, L.capeLen, 0.012 * S, {
        segX: 16, segY: 14, topWidthRatio: 0.72, bottomWidthRatio: 1.38,
        curveZ: (0.075 + openAmount * 0.045) * S, slopeZ: 0.11 * S,
        wrapCurvX: 0.75, pleatAmp: 0.018 * S, pleatCount: 5, centered: false
    });

    const capeRig = bindAutoSkinByAxis('cape_main_sheet', capeGeo, matCloth, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    if (capeRig.mesh) {
        capeRig.mesh.receiveShadow = false;
        markNamedPart(capeRig.mesh);
    }

    for (let i = 0; i < capeRig.bones.length; i++) {
        registerJoint(capeRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Bifurcated hem corner bones under cape_2_bone (Left = -X, Right = +X)
    const midBone = capeRig.bones[1] || capeRig.bones[0];
    const hemY = -L.capeLen * 0.34;
    const hemHalfX = L.capeBaseW * 0.56;
    const hemZ = 0.095 * S;
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const hemBone = makeBonePivot(`cape_hem_${tag}_bone`, midBone, [sgn * hemHalfX, hemY, hemZ], {
            role: 'cape_hem_corner', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 45], z: [-25, 25] }
        });
        const cornerTip = makeMesh(`cape_hem_weight_${tag}`, makeLatheProfile([
            [0, -0.028 * S], [0.015 * S, -0.012 * S], [0.018 * S, 0.008 * S], [0.008 * S, 0.022 * S], [0, 0.026 * S]
        ], 10), matHardware);
        cornerTip.position.set(0, -0.012 * S, 0.010 * S);
        hemBone.add(cornerTip);
    }

    // Embroidered lower gold trim bar on cape_3_bone (+Z offset prevents Z-fighting)
    const tipBone = capeRig.bones[2] || capeRig.tipBone;
    const hemTrimPts = [
        [-L.capeBaseW * 0.58, -L.capeLen * 0.24, 0.045 * S],
        [-L.capeBaseW * 0.28, -L.capeLen * 0.27, 0.088 * S],
        [0, -L.capeLen * 0.28, 0.102 * S],
        [L.capeBaseW * 0.28, -L.capeLen * 0.27, 0.088 * S],
        [L.capeBaseW * 0.58, -L.capeLen * 0.24, 0.045 * S]
    ];
    const lowerHemTrim = markNamedPart(makeMesh('cape_lower_hem_trim', makeTaperedTube(hemTrimPts, 0.009 * S, 16, 6), matHardware));
    tipBone.add(lowerHemTrim);

    // Optional asymmetric left-shoulder skinned ribbon (hasRibbon structure knob)
    if (hasRibbon) {
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [broochPos[0] - 0.012 * S, broochPos[1] - 0.018 * S, broochPos[2] + 0.012 * S], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 60], z: [-25, 25] }
        }));
        const ribbonOffset = makeOffsetGroup(ribbonPivot, 'ribbon_l_offset', { rot: [-openAmount * 0.30, 0, -0.08] });
        const ribPts = [
            [0, 0, 0],
            [-0.022 * S, -0.16 * S, 0.048 * S],
            [-0.036 * S, -0.34 * S, 0.088 * S],
            [-0.028 * S, -0.52 * S, 0.118 * S]
        ];
        const ribbonRig = makeSkinnedTube('shoulder_ribbon_l', ribPts, [0.016 * S, 0.022 * S, 0.026 * S, 0.018 * S], matCloth, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonOffset, pinRoot: true,
            tubularSeg: 14, radialSeg: 6, profile: 'ribbon', aspect: 2.1, normalHint: [0, 0, 1]
        });
        if (ribbonRig.mesh) ribbonRig.mesh.receiveShadow = false;
        for (let i = 0; i < ribbonRig.bones.length; i++) {
            registerJoint(ribbonRig.bones[i], {
                role: 'cloth_ribbon_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-12, 55], z: [-25, 25] }
            });
        }
        const aglet = makeMesh('ribbon_aglet_l', makeLatheProfile([
            [0, -0.034 * S], [0.012 * S, -0.016 * S], [0.015 * S, 0.008 * S], [0, 0.016 * S]
        ], 8), matHardware);
        aglet.position.set(ribbonRig.tipLocalPos[0], ribbonRig.tipLocalPos[1], ribbonRig.tipLocalPos[2]);
        ribbonRig.tipBone.add(aglet);
    }

    // Standard socket & analytical colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_cape_collar', type: 'box', parentNode: collarClaspPivot,
        center: [0, 0.02 * S, 0.02 * S], halfExtents: [L.collarHalfW * 1.05, 0.11 * S, 0.09 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.capeLen * 0.24, 0.075 * S], halfExtents: [L.capeBaseW * 0.48, L.capeLen * 0.25, 0.065 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_lower', type: 'box', parentNode: midBone,
        center: [0, -L.capeLen * 0.28, 0.095 * S], halfExtents: [L.capeBaseW * 0.58, L.capeLen * 0.28, 0.075 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            capeLength: Number(L.capeLen.toFixed(4)),
            collarSpan: Number((L.collarHalfW * 2).toFixed(4)),
            backClearance: Number(L.backClearZ.toFixed(4))
        }
    });
}