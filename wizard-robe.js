// Asset: wizard_robe | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Role: Arcane Mage Back-Mount Robe & Mantle (Rigid-Soft Decoupled Skinned Cape)
export const meta = {
    id: 'wizard_robe',
    name: 'Arcane Wizard Robe',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_cape', 'arcane_mantle'],
    sceneTags: ['robe', 'cape', 'wizard', 'mage', 'fantasy', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pyromancer', 'emerald_druid'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        robeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        drapeFlare: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        hasArcaneRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage', values: { colorway: 'astral_indigo', pauldronsTier: 1, robeLength: 1.0, drapeFlare: 0.15, hasArcaneRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Short Mantle', values: { colorway: 'emerald_druid', pauldronsTier: 1, robeLength: 0.75, drapeFlare: 0.0, hasArcaneRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Pyromancer', values: { colorway: 'crimson_pyromancer', pauldronsTier: 3, robeLength: 1.25, drapeFlare: 0.45, hasArcaneRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Astral', values: { colorway: 'astral_indigo', pauldronsTier: 2, robeLength: 1.05, drapeFlare: 0.6, hasArcaneRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Battle Mage Cloak', values: { colorway: 'crimson_pyromancer', pauldronsTier: 2, robeLength: 0.9, drapeFlare: 0.3, hasArcaneRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pointed_wizard_hat', 'arcane_spell_staff', 'alchemist_satchel', 'mystic_spellbook'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pyromancer', 'emerald_druid'], 'astral_indigo');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const robeLength = clamp(options.robeLength, 0.75, 1.25, 1.0);
    const drapeFlare = clamp(options.drapeFlare, 0.0, 1.0, 0.15);
    const hasArcaneRibbon = options.hasArcaneRibbon !== undefined ? Boolean(options.hasArcaneRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, robeLength, drapeFlare, hasArcaneRibbon, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { cloth: '#28366E', lining: '#4E2A6A', trim: '#D4A24C', leather: '#5A3A22', core: '#00E5FF' },
        crimson_pyromancer: { cloth: '#8C2434', lining: '#3B1D2A', trim: '#D4A24C', leather: '#4E2E1C', core: '#FF9E2C' },
        emerald_druid: { cloth: '#245B43', lining: '#1D3B32', trim: '#C9A45C', leather: '#634227', core: '#44FF99' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.24 * S, (clr.collarHalfW || 0.25) * S),
        shoulderLiftY: Math.max(0.055 * S, (clr.shoulderArchLiftY || 0.065) * S),
        backClearZ: Math.max(0.042 * S, (clr.backClearZ || 0.048) * S),
        collarY: 0.06 * S,
        collarH: 0.13 * S,
        capeTopW: Math.max(0.42 * S, (clr.collarHalfW || 0.25) * 1.85 * S),
        capeLen: 0.96 * S * robeLength,
        capeSlopeZ: (0.085 + drapeFlare * 0.06) * S,
        hemCornerX: Math.max(0.24 * S, (clr.collarHalfW || 0.25) * 1.15 * S),
        rBrooch: 0.036 * S,
        rScroll: 0.024 * S
    });

    const matRobeCloth = makeMat('mat_robe_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_mantle_lining', 'primary_surface', {
        color: pal.lining, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_clasp', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalRune = makeCanvasDecal('mat_decal_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.lining;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI / 2;
            const rad = i % 2 === 0 ? r * 0.58 : r * 0.22;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.trim;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * r * 0.82, cy + Math.sin(ang) * r * 0.82, w * 0.018, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_robe_cloth) matByName.mat_robe_cloth.color.set(p.cloth);
        if (matByName.mat_mantle_lining) matByName.mat_mantle_lining.color.set(p.lining);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_brass_clasp) matByName.mat_brass_clasp.color.set(p.trim);
        if (matByName.mat_arcane_gem) {
            matByName.mat_arcane_gem.color.set(p.core);
            setDayEmissive(matByName.mat_arcane_gem, p.core, 0.25);
            setNightEmissive(matByName.mat_arcane_gem, p.core, 1.45);
        }
        if (matByName.mat_decal_rune) {
            setDayEmissive(matByName.mat_decal_rune, p.core, 0.15);
            setNightEmissive(matByName.mat_decal_rune, p.core, 1.15);
        }
    });

    const mountPad = makeMesh('mount_pad_inner', makeRoundedBox(0.16 * S, 0.14 * S, 0.028 * S, 0.008 * S, 2, 2.4), matLeather);
    mountPad.position.set(0, L.collarY - 0.02 * S, 0.014 * S);
    animGroup.add(mountPad);

    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, 0], {
        role: 'collar_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    const archPts = [
        [-L.collarHalfW * 0.72, -0.02 * S, -0.14 * S],
        [-L.collarHalfW, L.shoulderLiftY * 0.65, -0.04 * S],
        [-L.collarHalfW * 0.78, L.shoulderLiftY, L.backClearZ + 0.012 * S],
        [0, L.shoulderLiftY * 0.85, L.backClearZ + 0.028 * S],
        [L.collarHalfW * 0.78, L.shoulderLiftY, L.backClearZ + 0.012 * S],
        [L.collarHalfW, L.shoulderLiftY * 0.65, -0.04 * S],
        [L.collarHalfW * 0.72, -0.02 * S, -0.14 * S]
    ];
    const mantleArch = markNamedPart(makeMesh(
        'mantle_arch_base',
        makeTaperedTube(archPts, [0.028 * S, 0.044 * S, 0.048 * S, 0.052 * S, 0.048 * S, 0.044 * S, 0.028 * S], 28, 10, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] }),
        matLining
    ));
    const trimPts = archPts.map(([x, y, z]) => [x * 1.03, y + 0.022 * S, z + 0.014 * S]);
    const mantleTrim = makeMesh(
        'mantle_trim_pipe',
        makeTaperedTube(trimPts, [0.010 * S, 0.013 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.010 * S], 24, 8),
        matBrass
    );
    collarClaspPivot.add(mantleArch, mantleTrim);

    const capeletBack = makeMesh(
        'mantle_capelet_back',
        makeCurvedPatch(L.collarHalfW * 1.65, 0.22 * S, 0.016 * S, 0.75, 0.35, { segX: 12, segY: 6, oval: 0.35 }),
        matLining
    );
    capeletBack.position.set(0, -0.045 * S, L.backClearZ + 0.042 * S);
    capeletBack.rotation.x = -0.18;
    collarClaspPivot.add(capeletBack);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const capSide = makeMesh(
            `mantle_capelet_${tag}`,
            makeCurvedPatch(0.18 * S, 0.19 * S, 0.014 * S, 0.55, 0.28, { segX: 8, segY: 6, oval: 0.4 }),
            matRobeCloth
        );
        capSide.position.set(sgn * (L.collarHalfW * 0.88), -0.025 * S, L.backClearZ * 0.35);
        capSide.rotation.set(-0.10, sgn * 1.15, -sgn * 0.22);
        collarClaspPivot.add(capSide);

        const broochGeo = makeLatheProfile([
            [0, -0.008 * S], [L.rBrooch, -0.008 * S], [L.rBrooch * 1.05, 0.004 * S],
            [L.rBrooch * 0.72, 0.014 * S], [0, 0.016 * S]
        ], 12);
        const brooch = makeMesh(`brooch_${tag}`, broochGeo, matBrass);
        brooch.position.set(sgn * L.collarHalfW * 0.68, -0.02 * S, -0.145 * S);
        brooch.rotation.x = -Math.PI * 0.5;
        collarClaspPivot.add(brooch);
    }

    const chainPts = [
        [-L.collarHalfW * 0.66, -0.02 * S, -0.155 * S],
        [-L.collarHalfW * 0.32, -0.075 * S, -0.168 * S],
        [0, -0.095 * S, -0.172 * S],
        [L.collarHalfW * 0.32, -0.075 * S, -0.168 * S],
        [L.collarHalfW * 0.66, -0.02 * S, -0.155 * S]
    ];
    const claspChain = makeMesh('clasp_chain', makeTaperedTube(chainPts, 0.009 * S, 16, 6), matBrass);
    const claspFrame = makeMesh('clasp_medallion_frame', makeRoundedBox(0.056 * S, 0.056 * S, 0.022 * S, 0.012 * S, 2, 2.4), matBrass);
    claspFrame.position.set(0, -0.095 * S, -0.174 * S);
    claspFrame.rotation.z = Math.PI * 0.25;
    const claspGem = makeMesh('clasp_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGem, false);
    claspGem.position.set(0, -0.095 * S, -0.184 * S);
    collarClaspPivot.add(claspChain, claspFrame, claspGem);

    const collarBack = markNamedPart(makeMesh(
        'collar_wall_back',
        makeCurvedPatch(L.collarHalfW * 1.42, L.collarH, 0.016 * S, 1.35, -0.35, { segX: 12, segY: 6, oval: 0.2 }),
        matRobeCloth
    ));
    collarBack.position.set(0, L.shoulderLiftY + L.collarH * 0.42, L.backClearZ + 0.048 * S);
    collarBack.rotation.x = 0.24;
    collarClaspPivot.add(collarBack);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const wing = makeMesh(
            `collar_wing_${tag}`,
            makeCurvedPatch(0.11 * S, L.collarH * 0.92, 0.014 * S, 0.65, -0.22, { segX: 6, segY: 5, oval: 0.28 }),
            matLining
        );
        wing.position.set(sgn * (L.collarHalfW * 0.64), L.shoulderLiftY + L.collarH * 0.36, L.backClearZ * 0.45);
        wing.rotation.set(0.18, sgn * 1.05, -sgn * 0.14);
        collarClaspPivot.add(wing);
    }

    const rimPts = [
        [-L.collarHalfW * 0.72, L.shoulderLiftY + L.collarH * 0.72, L.backClearZ * 0.30],
        [-L.collarHalfW * 0.46, L.shoulderLiftY + L.collarH * 0.88, L.backClearZ + 0.056 * S],
        [0, L.shoulderLiftY + L.collarH * 0.96, L.backClearZ + 0.072 * S],
        [L.collarHalfW * 0.46, L.shoulderLiftY + L.collarH * 0.88, L.backClearZ + 0.056 * S],
        [L.collarHalfW * 0.72, L.shoulderLiftY + L.collarH * 0.72, L.backClearZ * 0.30]
    ];
    const collarRim = makeMesh('collar_gold_rim', makeTaperedTube(rimPts, 0.010 * S, 20, 8), matBrass);
    collarClaspPivot.add(collarRim);

    const backCrestPlate = markNamedPart(makeMesh(
        'back_crest_plate',
        makeRoundedBox(0.145 * S, 0.145 * S, 0.024 * S, 0.016 * S, 2, 2.5),
        matBrass
    ));
    backCrestPlate.position.set(0, -0.025 * S, L.backClearZ + 0.056 * S);
    const backCrestBezel = makeMesh(
        'back_crest_bezel',
        makeLatheProfile([
            [0, -0.008 * S], [0.068 * S, -0.008 * S], [0.072 * S, 0.006 * S], [0.058 * S, 0.012 * S], [0, 0.012 * S]
        ], 16),
        matBrass
    );
    backCrestBezel.position.set(0, -0.025 * S, L.backClearZ + 0.064 * S);
    backCrestBezel.rotation.x = Math.PI * 0.5;
    const backCrestGem = makeMesh('back_crest_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matGem, false);
    backCrestGem.position.set(0, 0.055 * S, L.backClearZ + 0.068 * S);
    collarClaspPivot.add(backCrestPlate, backCrestBezel, backCrestGem);

    mountSurfaceDecal('decal_arcane_crest', backCrestPlate, matDecalRune, [0.118 * S, 0.118 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: collarClaspPivot
    });

    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, 0.015 * S, L.backClearZ + 0.022 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 35], z: [-15, 15] }
    }));
    const capeOffset = makeOffsetGroup(capePivot, 'cape_drape_offset', { rot: [-drapeFlare * 0.24, 0, 0] });

    const capeGeo = makeSubdividedSheet(L.capeTopW, L.capeLen, 0.016 * S, {
        segX: 10, segY: 14, topWidthRatio: 1.0, bottomWidthRatio: 1.48,
        curveZ: 0.065 * S, slopeZ: L.capeSlopeZ, wrapCurvX: 0.85,
        pleatAmp: 0.018 * S, pleatCount: 5, centered: false
    });
    const capeRig = bindAutoSkinByAxis('wizard_robe_drape', capeGeo, matRobeCloth, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    if (capeRig && capeRig.mesh) {
        capeRig.mesh.receiveShadow = false;
        markNamedPart(capeRig.mesh);
    }
    for (const bone of capeRig.bones) {
        markNamedPart(bone);
        registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    const stoleBand = makeMesh('stole_band_upper', makeRoundedBox(0.088 * S, 0.22 * S, 0.018 * S, 0.008 * S, 2, 2.3), matBrass);
    stoleBand.position.set(0, -L.capeLen * 0.18, 0.036 * S);
    capeRig.bones[0].add(stoleBand);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const hemBone = markNamedPart(makeBonePivot(
            `cape_hem_${tag}_bone`,
            capeRig.bones[1],
            [sgn * L.hemCornerX, -L.capeLen * 0.30, 0.042 * S],
            { role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 55], z: [-25, 25] } }
        ));
        const hemWeight = makeMesh(`hem_weight_${tag}`, makeRoundedBox(0.046 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBrass);
        hemWeight.rotation.z = sgn * 0.16;
        const hemCharm = makeMesh(`hem_charm_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGem, false);
        hemCharm.position.set(0, -0.036 * S, 0.006 * S);
        hemBone.add(hemWeight, hemCharm);
    }

    const hemCenter = makeMesh('hem_center_medallion', makeRoundedBox(0.072 * S, 0.068 * S, 0.020 * S, 0.010 * S, 2, 2.4), matBrass);
    hemCenter.position.set(0, -L.capeLen * 0.24, 0.038 * S);
    hemCenter.rotation.z = Math.PI * 0.25;
    const hemCenterGem = makeMesh('hem_center_gem', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matGem, false);
    hemCenterGem.position.set(0, -L.capeLen * 0.24, 0.052 * S);
    capeRig.bones[2].add(hemCenter, hemCenterGem);

    if (hasArcaneRibbon) {
        const ribbonPivot = markNamedPart(mountPivotAtLocal(
            'ribbon_l_pivot',
            collarClaspPivot,
            [-L.collarHalfW * 0.78, 0.01 * S, L.backClearZ + 0.030 * S],
            { role: 'ribbon_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-35, 25] } }
        ));
        const ribbonClasp = makeMesh('ribbon_l_clasp', makeRoundedBox(0.044 * S, 0.044 * S, 0.026 * S, 0.010 * S, 2, 2.4), matBrass);
        ribbonPivot.add(ribbonClasp);

        const ribbonPts = [
            [0, 0, 0],
            [-0.04 * S, -0.16 * S, 0.032 * S],
            [-0.08 * S, -0.34 * S, 0.058 * S],
            [-0.06 * S, -0.52 * S, 0.082 * S]
        ];
        const ribbonRig = makeSkinnedTube('ribbon_l_tail', ribbonPts, [0.026 * S, 0.024 * S, 0.022 * S, 0.018 * S], matLining, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonPivot, pinRoot: true,
            tubularSeg: 14, radialSeg: 6, profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1]
        });
        if (ribbonRig && ribbonRig.mesh) ribbonRig.mesh.receiveShadow = false;
        for (const rBone of ribbonRig.bones) {
            registerJoint(rBone, {
                role: 'cloth_ribbon', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-12, 60], z: [-30, 30] }
            });
        }
        const ribbonCharm = makeMesh('ribbon_l_charm', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matGem, false);
        ribbonCharm.position.set(...ribbonRig.tipLocalPos);
        ribbonRig.tipBone.add(ribbonCharm);

        const scrollTilt = (rand() - 0.5) * 0.08;
        const scrollTube = makeMesh(
            'scroll_tube_r',
            makeLatheProfile([
                [0, -0.09 * S], [L.rScroll, -0.09 * S], [L.rScroll * 0.96, 0], [L.rScroll, 0.09 * S], [0, 0.09 * S]
            ], 12),
            matLeather
        );
        scrollTube.position.set(L.collarHalfW * 0.72, 0.02 * S, L.backClearZ + 0.036 * S);
        scrollTube.rotation.set(0.18 + scrollTilt, -0.25, -0.62);
        const scrollBand = makeMesh('scroll_band_r', makeRoundedBox(L.rScroll * 2.3, 0.026 * S, L.rScroll * 2.3, 0.006 * S, 2, 2.2), matBrass);
        scrollBand.position.copy(scrollTube.position);
        scrollBand.rotation.copy(scrollTube.rotation);
        const scrollCapTop = makeMesh('scroll_cap_top_r', makeRoundedBox(L.rScroll * 2.2, 0.018 * S, L.rScroll * 2.2, 0.005 * S, 2, 2.2), matBrass);
        scrollCapTop.position.set(L.collarHalfW * 0.72 + 0.052 * S, 0.02 * S + 0.072 * S, L.backClearZ + 0.050 * S);
        scrollCapTop.rotation.copy(scrollTube.rotation);
        collarClaspPivot.add(scrollTube, scrollBand, scrollCapTop);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('familiar_perch', collarClaspPivot, [L.collarHalfW * 0.72, L.shoulderLiftY + 0.055 * S, 0.01 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_collar_mantle', type: 'box', parentNode: collarClaspPivot,
        center: [0, L.shoulderLiftY * 0.6, L.backClearZ * 0.5],
        halfExtents: [L.collarHalfW * 1.05, 0.14 * S, 0.15 * S], layer: 'equipment'
    });
    addCollider({
        name: 'col_robe_drape', type: 'box', parentNode: capeRig.bones[1],
        center: [0, -L.capeLen * 0.15, 0.04 * S],
        rot: [-0.12, 0, 0],
        halfExtents: [L.capeTopW * 0.65, L.capeLen * 0.42, 0.07 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            capeLength: Number(L.capeLen.toFixed(4))
        }
    });
}