// Asset: gothic_vampire_aristocrat | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Gothic Vampire Aristocrat with high-collar crimson-lined cape,
// ruffled cravat & ruby brooch, parted slicked hair, monocle, baldric, and buckled cavalier boots.

export const meta = {
    id: 'gothic_vampire_aristocrat',
    name: 'Gothic Vampire Aristocrat with High-Collar Cape',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'vampire', 'gothic', 'aristocrat', 'noble', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_lord', options: ['crimson_lord', 'obsidian_count', 'ivory_baron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Lord', values: { colorway: 'crimson_lord', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, hasCape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Noble', values: { colorway: 'obsidian_count', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, hasCape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sovereign', values: { colorway: 'crimson_lord', accentColor: '#FF2E4C', buildWidth: 1.16, pauldronsTier: 3, hasCape: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Blood Moon Count', values: { colorway: 'obsidian_count', accentColor: '#C73BFF', buildWidth: 1.02, pauldronsTier: 2, hasCape: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ivory Duelist', values: { colorway: 'ivory_baron', accentColor: '#FF9E2C', buildWidth: 0.95, pauldronsTier: 3, hasCape: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['silver_gothic_rapier', 'crimson_bat_wings', 'ornate_vampire_coffin', 'gothic_candelabra_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidCape, bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_lord', 'obsidian_count', 'ivory_baron'], 'crimson_lord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const hasCape = options.hasCape !== undefined ? Boolean(options.hasCape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, hasCape, nightMode, scale: S });

    const PALETTES = {
        crimson_lord: {
            coat: '#262330', vest: '#4E1826', cape: '#231D2A', lining: '#9E1F32',
            leather: '#2C2630', metal: '#D4A24C', skin: '#EDE3DC', hair: '#232530',
            ivory: '#F4EDE4', lip: '#9E5860', gem: '#FF2E4C'
        },
        obsidian_count: {
            coat: '#1E2330', vest: '#3B2354', cape: '#1D1E2C', lining: '#692C8C',
            leather: '#232630', metal: '#B8C4D0', skin: '#E6E2E8', hair: '#202430',
            ivory: '#ECEEF5', lip: '#8A5B72', gem: '#C73BFF'
        },
        ivory_baron: {
            coat: '#D9D2C5', vest: '#6E1E2E', cape: '#3A1D26', lining: '#8C2234',
            leather: '#4A2E22', metal: '#D9A74A', skin: '#EFE6DF', hair: '#565E6E',
            ivory: '#FFF7EC', lip: '#A46468', gem: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_lord;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.33 * S * buildWidth, torsoD: 0.235 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.19 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_vamp_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_vamp_coat', 'primary_surface', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_vamp_vest', 'cloth_accent', { color: pal.vest, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_vamp_cape', 'cloth_accent', { color: pal.cape, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLining = makeMat('mat_vamp_lining', 'cloth_accent', { color: pal.lining, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_vamp_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_vamp_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_vamp_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matIvory = makeMat('mat_vamp_ivory', 'secondary_trim', { color: pal.ivory, roughness: 0.60, metalness: 0.02 });
    const matLip = makeMat('mat_vamp_lip', 'organic_skin', { color: pal.lip, roughness: 0.40, metalness: 0.02 });
    const matOral = makeMat('mat_vamp_oral', 'organic_skin', { color: '#4A1822', roughness: 0.55, metalness: 0.0 });
    const matGlass = makeMat('mat_vamp_glass', 'glass_clear', { color: '#C8E6F8', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
    const matGem = makeMat('mat_vamp_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28, nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_vamp_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.vest;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.16);
        ctx.lineTo(cx + w * 0.10, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.30, cy - h * 0.18);
        ctx.lineTo(cx + w * 0.24, cy + h * 0.08);
        ctx.lineTo(cx + w * 0.10, cy + h * 0.02);
        ctx.lineTo(cx, cy + h * 0.22);
        ctx.lineTo(cx - w * 0.10, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.24, cy + h * 0.08);
        ctx.lineTo(cx - w * 0.30, cy - h * 0.18);
        ctx.lineTo(cx - w * 0.10, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_lord;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_vamp_coat) matByName.mat_vamp_coat.color.set(p.coat);
        if (matByName.mat_vamp_vest) matByName.mat_vamp_vest.color.set(p.vest);
        if (matByName.mat_vamp_cape) matByName.mat_vamp_cape.color.set(p.cape);
        if (matByName.mat_vamp_lining) matByName.mat_vamp_lining.color.set(p.lining);
        if (matByName.mat_vamp_leather) matByName.mat_vamp_leather.color.set(p.leather);
        if (matByName.mat_vamp_metal) matByName.mat_vamp_metal.color.set(p.metal);
        if (matByName.mat_vamp_skin) matByName.mat_vamp_skin.color.set(p.skin);
        if (matByName.mat_vamp_hair) matByName.mat_vamp_hair.color.set(p.hair);
        if (matByName.mat_vamp_ivory) matByName.mat_vamp_ivory.color.set(p.ivory);
        if (matByName.mat_vamp_gem) {
            matByName.mat_vamp_gem.color.set(g);
            setDayEmissive(matByName.mat_vamp_gem, g, 0.28);
            setNightEmissive(matByName.mat_vamp_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Torso, Aristocratic Waistcoat, Frock Coat & Cummerbund ----
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matIvory));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.03 * S, L.torsoH * 0.90, {
        clearance: 0.010 * S, thickness: 0.012 * S, openFrontDeg: 18, hemFlare: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waistcoat', vestGeo, matVest)));
    vestGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.95, {
        clearance: 0.018 * S, thickness: 0.016 * S, openFrontDeg: 52, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_frock_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const sashGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_waist_sash', sashGeo, matLining)));
    sashGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.054 * S, 0.020 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('char_belt_buckle', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Double-breasted gold waistcoat buttons (front +Z)
    for (const rowY of [0.18 * S, 0.25 * S, 0.31 * S]) {
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(rowY, sgn * 0.36, 0.002 * S);
            const btnGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.010 * S, 8);
            const btn = makeMesh(`coat_btn_${sgn > 0 ? 'l' : 'r'}_${Math.round(rowY * 100)}`, btnGeo, matMetal, false);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    // Back-view aristocratic martingale half-belt + brass buttons (detailed back_34 even without cape)
    const backBeltPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI, 0.005 * S);
    const backBeltGeo = makeRoundedBox(L.torsoW * 0.56, 0.034 * S, 0.018 * S, 0.007 * S, 2, 2.4);
    const backBelt = makeMesh('back_martingale_belt', backBeltGeo, matCoat);
    backBelt.position.set(0, backBeltPos[1], backBeltPos[2]);
    trunk.torsoPivot.add(backBelt);
    backBeltGeo.dispose();

    for (const sgn of [-1, 1]) {
        const mbGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 8);
        const mb = makeMesh(`back_belt_btn_${sgn > 0 ? 'l' : 'r'}`, mbGeo, matMetal, false);
        mb.rotation.x = Math.PI * 0.5;
        mb.position.set(sgn * L.torsoW * 0.22, backBeltPos[1], backBeltPos[2] - 0.008 * S);
        trunk.torsoPivot.add(mb);
        mbGeo.dispose();
    }

    // Skinned rear frock coattails
    const coattailGeo = makeSubdividedSheet(L.torsoW * 0.92, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.88, bottomWidthRatio: 1.24,
        curveZ: -0.045 * S, wrapCurvX: 1.4, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('frock_coattails', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'coattail', axis: 'y', invert: true, pinRoot: true, parent: trunk.hipsPivot
    });
    coattailRig.group.position.set(0, 0.05 * S, -(pelvisD * 0.5 + 0.012 * S));
    if (coattailRig.mesh) coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    // Hero Asymmetry #1: Diagonal aristocratic baldric strap + crest medallion + right-hip pocket watch fob
    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.008 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.10, 0.008 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.044 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_baldric_strap', baldricGeo, matLeather)));
    baldricGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, 0.26, 0.016 * S);
    const medGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.014 * S, 16);
    const medMesh = makeMesh('baldric_crest_medallion', medGeo, matMetal);
    medMesh.rotation.set(Math.PI * 0.5, 0, 0);
    medMesh.position.set(medPos[0], medPos[1], medPos[2]);
    trunk.torsoPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('decal_crest_badge', medMesh, decalCrest, [0.064 * S, 0.064 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const fobAnchor = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.25, 0.008 * S);
    const fobChainPts = [
        [fobAnchor[0], fobAnchor[1], fobAnchor[2]],
        [fobAnchor[0] - 0.016 * S, fobAnchor[1] - 0.055 * S, fobAnchor[2] + 0.018 * S],
        [fobAnchor[0] - 0.006 * S, fobAnchor[1] - 0.115 * S, fobAnchor[2] + 0.012 * S]
    ];
    const fobChainGeo = makeTaperedTube(fobChainPts, 0.005 * S, 10, 6);
    trunk.torsoPivot.add(makeMesh('hip_fob_chain', fobChainGeo, matMetal, false));
    fobChainGeo.dispose();

    const fobWatchGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.012 * S, 12);
    const fobWatch = makeMesh('hip_fob_pendant', fobWatchGeo, matMetal);
    fobWatch.rotation.z = Math.PI * 0.5;
    fobWatch.position.set(fobAnchor[0] - 0.008 * S, fobAnchor[1] - 0.125 * S, fobAnchor[2] + 0.012 * S);
    trunk.torsoPivot.add(fobWatch);
    fobWatchGeo.dispose();

    // Sculpted layered lace cravat / jabot + ruby brooch at upper chest
    const cravatBaseZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, 0, 0.008 * S)[2];
    const cravatSpecs = [
        { y: L.torsoH * 0.84, w: 0.082 * S, h: 0.052 * S, d: 0.026 * S, zOff: 0.008 * S },
        { y: L.torsoH * 0.75, w: 0.072 * S, h: 0.054 * S, d: 0.024 * S, zOff: 0.004 * S },
        { y: L.torsoH * 0.67, w: 0.054 * S, h: 0.048 * S, d: 0.020 * S, zOff: 0.0 }
    ];
    for (const [idx, cSpec] of cravatSpecs.entries()) {
        const cGeo = makeRoundedBox(cSpec.w, cSpec.h, cSpec.d, 0.009 * S, 2, 2.3, 0.85);
        const cMesh = makeMesh(`cravat_ruffle_${idx + 1}`, cGeo, matIvory);
        cMesh.position.set(0, trunk.toUpperTorsoY(cSpec.y), cravatBaseZ + cSpec.zOff);
        trunk.upperTorsoHost.add(cMesh);
        cGeo.dispose();
    }

    const broochFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.018 * S, 0.008 * S, 2, 2.4), 0.14);
    const broochFrame = makeMesh('cravat_brooch_frame', broochFrameGeo, matMetal);
    broochFrame.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.86), cravatBaseZ + 0.022 * S);
    trunk.upperTorsoHost.add(broochFrame);
    broochFrameGeo.dispose();

    const broochGemGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.014 * S, 0.006 * S, 2, 2.5);
    const broochGem = makeMesh('cravat_brooch_gem', broochGemGeo, matGem, false);
    broochGem.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.86), cravatBaseZ + 0.030 * S);
    trunk.upperTorsoHost.add(broochGem);
    broochGemGeo.dispose();

    // ---- Neck Bridge, Shirt Collar & Head ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.055 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const shirtCollarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.076 * S, 0.036 * S], [0.068 * S, 0.046 * S], [0, 0.046 * S]
    ], 16);
    const shirtCollar = makeMesh('shirt_collar_ring', shirtCollarGeo, matIvory);
    shirtCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(shirtCollar);
    shirtCollarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    // Eyes, Blush, Pointed Vampire Ears, Facial Features + Fangs, Hair & Monocle
    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        // Subtle aristocratic pointed vampire ears
        const earBase = evalVinylHeadPoint(L.headH, sgn * 88, -4, -0.010 * S);
        const earPts = [
            [earBase[0], earBase[1] + L.headH * 0.46, earBase[2]],
            [earBase[0] + sgn * 0.036 * S, earBase[1] + L.headH * 0.46 + 0.018 * S, earBase[2] - 0.016 * S],
            [earBase[0] + sgn * 0.068 * S, earBase[1] + L.headH * 0.46 + 0.042 * S, earBase[2] - 0.034 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.022 * S, 0.016 * S, 0.004 * S], 8, 8, { profile: 'blade_lock', aspect: 1.4 });
        trunk.headPivot.add(makeMesh(`vamp_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matSkin));
        earGeo.dispose();
    }

    // Tiny sculpted ivory vampire fangs synced with upper teeth morphs
    const extraMorphMeshes = [];
    for (const sgn of [-1, 1]) {
        const fangPt = evalVinylHeadPoint(L.headH, sgn * 7.5, -26, 0.002 * S);
        const fangGeo = new THREE.ConeGeometry(0.0055 * S, 0.016 * S, 6);
        const fangMesh = makeMesh(`vamp_fang_${sgn > 0 ? 'l' : 'r'}`, fangGeo, matIvory, false);
        fangMesh.rotation.x = Math.PI;
        fangMesh.position.set(fangPt[0], fangPt[1] + L.headH * 0.46 - 0.006 * S, fangPt[2]);
        trunk.headPivot.add(fangMesh);
        fangGeo.dispose();
        extraMorphMeshes.push({ mesh: fangMesh, partRole: 'teeth_upper' });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matSkin, lip: matLip, nose: matSkin, oralCavity: matOral, teeth: matIvory
    }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: extraMorphMeshes
    });

    // Hero Asymmetry #2: Refined 3:7 parted aristocratic hair + widow's peak
    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { hasAhoge: false });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const wpTop = evalVinylHeadPoint(L.headH, 0, 56, 0.012 * S);
    const wpTip = evalVinylHeadPoint(L.headH, 0, 44, 0.016 * S);
    const widowPeakGeo = makeTaperedTube([
        [wpTop[0], wpTop[1] + L.headH * 0.46, wpTop[2]],
        [wpTip[0], wpTip[1] + L.headH * 0.46, wpTip[2]]
    ], [0.022 * S, 0.005 * S], 6, 6, { profile: 'blade_lock', widthHint: [1, 0, 0] });
    trunk.headPivot.add(makeMesh('hair_widows_peak', widowPeakGeo, matHair));
    widowPeakGeo.dispose();

    // Hero Asymmetry #3: Left-eye aristocratic brass monocle + temple chain
    const rMonocle = 0.044 * S;
    const monoPt = evalVinylHeadPoint(L.headH, 22, -4, 0.020 * S);
    const monoRimGeo = new THREE.TorusGeometry(rMonocle, 0.0055 * S, 8, 20);
    const monoRim = makeMesh('monocle_rim', monoRimGeo, matMetal, false);
    monoRim.position.set(monoPt[0], monoPt[1] + L.headH * 0.46, monoPt[2]);
    monoRim.rotation.y = 0.36;
    trunk.headPivot.add(monoRim);
    monoRimGeo.dispose();

    const monoLensGeo = new THREE.CylinderGeometry(rMonocle * 0.94, rMonocle * 0.94, 0.004 * S, 16);
    const monoLens = makeMesh('monocle_lens', monoLensGeo, matGlass, false);
    monoLens.position.set(monoPt[0], monoPt[1] + L.headH * 0.46, monoPt[2]);
    monoLens.rotation.set(Math.PI * 0.5, 0, -0.36);
    trunk.headPivot.add(monoLens);
    monoLensGeo.dispose();

    const monoEarPt = evalVinylHeadPoint(L.headH, 84, -8, 0.008 * S);
    const monoMidPt = evalVinylHeadPoint(L.headH, 54, -14, 0.016 * S);
    const monoChainGeo = makeTaperedTube([
        [monoPt[0] + rMonocle * 0.85, monoPt[1] + L.headH * 0.46 - 0.006 * S, monoPt[2] - 0.010 * S],
        [monoMidPt[0], monoMidPt[1] + L.headH * 0.46, monoMidPt[2]],
        [monoEarPt[0], monoEarPt[1] + L.headH * 0.46, monoEarPt[2]]
    ], 0.0035 * S, 10, 6);
    trunk.headPivot.add(makeMesh('monocle_chain', monoChainGeo, matMetal, false));
    monoChainGeo.dispose();

    // ---- Signature High-Standing Gothic Vampire Collar & Full Skinned Cape ----
    if (hasCape) {
        const collarBaseY = trunk.toUpperTorsoY(L.torsoH - 0.025 * S);
        const collarH = 0.30 * S;
        const collarW = 0.38 * S * buildWidth;

        // Sweeping rear high-collar outer velvet shell (curves around back -Z & flanks, open front +Z)
        const collarOuterGeo = bakeConvexEdgeHighlight(makeCurvedPatch(collarW, collarH, 0.018 * S, -3.6 / Math.max(0.1, collarW), -0.8 / Math.max(0.1, collarH), {
            segX: 12, segY: 8, oval: 0.35
        }), 0.10);
        const collarOuter = markNamedPart(makeMesh('high_collar_outer', collarOuterGeo, matCape));
        collarOuter.position.set(0, collarBaseY + collarH * 0.46, -(L.torsoD * 0.56 + 0.075 * S));
        collarOuter.rotation.x = -0.26;
        trunk.upperTorsoHost.add(collarOuter);
        collarOuterGeo.dispose();

        // Stepped crimson satin inner lining (offset forward +Z by >= 0.012*S for zero Z-fighting)
        const collarInnerGeo = makeCurvedPatch(collarW * 0.90, collarH * 0.90, 0.012 * S, -3.5 / Math.max(0.1, collarW), -0.75 / Math.max(0.1, collarH), {
            segX: 10, segY: 6, oval: 0.35
        });
        const collarInner = makeMesh('high_collar_lining', collarInnerGeo, matLining);
        collarInner.position.set(0, collarBaseY + collarH * 0.45, -(L.torsoD * 0.56 + 0.058 * S));
        collarInner.rotation.x = -0.24;
        trunk.upperTorsoHost.add(collarInner);
        collarInnerGeo.dispose();

        // Flared Gothic wing-tips framing both sides of the head + gold trim arch
        for (const sgn of [-1, 1]) {
            const wingGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.13 * S, 0.27 * S, 0.016 * S, sgn * 1.4, -0.5, { segX: 6, segY: 6, oval: 0.42 }), 0.12);
            const wingMesh = makeMesh(`collar_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matCape);
            wingMesh.position.set(sgn * (L.torsoW * 0.48 + 0.032 * S), collarBaseY + 0.13 * S, -(L.torsoD * 0.24));
            wingMesh.rotation.set(-0.18, sgn * 0.92, -sgn * 0.26);
            trunk.upperTorsoHost.add(wingMesh);
            wingGeo.dispose();
        }

        const trimPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = (i / 10) * 2 - 1;
            const ang = u * 1.38;
            const tx = Math.sin(ang) * (collarW * 0.46);
            const tz = -Math.cos(ang) * (L.torsoD * 0.56 + 0.095 * S) + 0.03 * S * (1 - Math.abs(u));
            const ty = collarBaseY + collarH * (0.94 - 0.14 * u * u) + 0.02 * S * Math.cos(u * Math.PI * 0.5);
            trimPts.push([tx, ty, tz]);
        }
        const collarTrimGeo = makeTaperedTube(trimPts, 0.010 * S, 16, 8);
        trunk.upperTorsoHost.add(makeMesh('high_collar_gold_trim', collarTrimGeo, matMetal));
        collarTrimGeo.dispose();

        // Full pleated skinned cape (called AFTER outer coat/belt/collar shells)
        const capeRes = buildHumanoidCape(torsoSpec, trunk, matCape, {
            scale: S, style: 'full_cape', topYFrac: 0.95,
            length: 0.72 * S, topWidth: L.torsoW * 1.10, bottomWidthRatio: 1.52,
            flareZ: -0.11 * S, pleatAmp: 0.018 * S, pleatCount: 5, claspMat: matMetal, shoulderStrap: true
        });
        if (capeRes && capeRes.mesh) capeRes.mesh.receiveShadow = false;

        // Golden aristocratic clasp chain draping across the upper chest
        const claspZ = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.91, 0.55, 0.014 * S)[2];
        const chainSpanX = L.torsoW * 0.34;
        const claspChainPts = [
            [-chainSpanX, trunk.toUpperTorsoY(L.torsoH * 0.91), claspZ],
            [-chainSpanX * 0.5, trunk.toUpperTorsoY(L.torsoH * 0.85), claspZ + 0.016 * S],
            [0, trunk.toUpperTorsoY(L.torsoH * 0.83), claspZ + 0.022 * S],
            [chainSpanX * 0.5, trunk.toUpperTorsoY(L.torsoH * 0.85), claspZ + 0.016 * S],
            [chainSpanX, trunk.toUpperTorsoY(L.torsoH * 0.91), claspZ]
        ];
        const claspChainGeo = makeTaperedTube(claspChainPts, 0.0065 * S, 12, 6);
        trunk.upperTorsoHost.add(makeMesh('cape_clasp_chain', claspChainGeo, matMetal, false));
        claspChainGeo.dispose();
    }

    // ---- Arms, Lace Cuffs, Gloves, Sockets & Tiered Gothic Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.46, yEndFrac: 0.84, clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matVest));
        sleeveCuffGeo.dispose();

        const laceCuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.80, yEndFrac: 0.98, clearance: 0.016 * S, flareTop: 0.006 * S, flareBot: 0.016 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`lace_wrist_frill_${side}`, laceCuffGeo, matIvory));
        laceCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });

        if (side === 'r' && mitten) {
            const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 6, 12);
            const ringMesh = makeMesh('signet_ring_r', ringGeo, matMetal, false);
            ringMesh.position.set(mitten.gripLocalPos[0], mitten.gripLocalPos[1] + 0.012 * S, mitten.gripLocalPos[2] + 0.016 * S);
            mitten.host.add(ringMesh);
            ringGeo.dispose();
        }

        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Epaulets (Tier 1) or Articulated Gothic Shoulder Mantles (Tier 2-3)
        if (pauldronsTier === 1) {
            const epGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.068 * S, 0.007 * S, 2, 2.4);
            const epMesh = makeMesh(`epaulet_${side}`, epGeo, matMetal);
            epMesh.position.set(sgn * (L.shoulderHalfW - 0.005 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            epMesh.rotation.z = -sgn * 0.24;
            trunk.upperTorsoHost.add(epMesh);
            epGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.118 * S * (0.88 + pauldronsTier * 0.11);
            const pH = 0.132 * S * (0.90 + pauldronsTier * 0.06);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.14);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matCoat);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.82, pH * 0.34, 0.014 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.65 });
            const pTrim = makeMesh(`pauldron_trim_${side}`, pTrimGeo, matMetal);
            pTrim.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pTrim.position.set(sgn * (pW * 0.36), 0.032 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const studGeo = new THREE.OctahedronGeometry(0.016 * S, 1);
                const studMesh = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                studMesh.position.set(sgn * (pW * 0.42), 0.044 * S, 0.018 * S);
                pPivot.add(studMesh);
                studGeo.dispose();
            }
        }
    }

    // ---- Legs & Aristocratic Buckled Cavalier Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matCoat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.054 * S, rEnd: 0.046 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const bootCuffGeo = makeConformedLimbCuff(leg, {
            yStartFrac: 0.10, yEndFrac: 0.38, clearance: 0.015 * S, flareTop: 0.016 * S, flareBot: 0.008 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, bootCuffGeo, matLeather));
        bootCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matMetal
        }, { leg, soleH: L.soleH, hasToeCap: true, hasBuckle: true, scale: S });
    }

    // ---- Mandatory & Role-Specific Sockets + Physics Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, -0.02 * S], [0.22, 0, 0.14], {
        accepts: ['weapon_melee']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.50, 0.06 * S, 0.04 * S], [0, 0.3, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}