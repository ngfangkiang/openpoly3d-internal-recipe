// Asset: dwarf_rogue | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Rogue — Stout vinyl-chibi dwarven assassin with braided beard, rogue cowl/mask, bandolier, poison vial & twin-sheath back harness.

export const meta = {
    id: 'dwarf_rogue',
    name: 'Dwarf Rogue',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'rogue', 'assassin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shadow_guild', options: ['shadow_guild', 'crimson_cutthroat', 'iron_delver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.04, max: 1.32, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'assassin_cowl', options: ['assassin_cowl', 'bandana_bare', 'shadow_mask'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shadow Guild', values: { colorway: 'shadow_guild', accentColor: '', buildWidth: 1.20, pauldronsTier: 1, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tunnel Scout', values: { colorway: 'shadow_guild', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'bandana_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Iron Delver Boss', values: { colorway: 'iron_delver', accentColor: '', buildWidth: 1.32, pauldronsTier: 3, headgearStyle: 'assassin_cowl', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Stalker', values: { colorway: 'shadow_guild', accentColor: '#00E5FF', buildWidth: 1.20, pauldronsTier: 2, headgearStyle: 'shadow_mask', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Cutthroat', values: { colorway: 'crimson_cutthroat', accentColor: '#FF9E2C', buildWidth: 1.16, pauldronsTier: 2, headgearStyle: 'bandana_bare', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dwarf_twin_daggers', 'alchemist_poison_vial', 'thieves_guild_chest', 'dwarven_tavern_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeImplicitBlob,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        makeBonePivot, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shadow_guild', 'crimson_cutthroat', 'iron_delver'], 'shadow_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.04, 1.32, 1.20);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['assassin_cowl', 'bandana_bare', 'shadow_mask'], 'assassin_cowl');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        shadow_guild: { tunic: '#363E4A', leather: '#4E3322', darkLeather: '#322219', metal: '#C89B48', iron: '#3E4652', skin: '#EFC09F', hair: '#8B4226', gem: '#3FE06B' },
        crimson_cutthroat: { tunic: '#8E2E3A', leather: '#3C281E', darkLeather: '#291B15', metal: '#D9A74A', iron: '#434A54', skin: '#F2C4A2', hair: '#3B2820', gem: '#FF9E2C' },
        iron_delver: { tunic: '#3B5B4F', leather: '#4A3828', darkLeather: '#2E251E', metal: '#B8C4D0', iron: '#3A414A', skin: '#EBB896', hair: '#5C626E', gem: '#00E5FF' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.shadow_guild;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.255 * S,
        hipY: 0.668 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.215 * S,
        lowerArmLen: 0.205 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.31 * S,
        lowerLegLen: 0.31 * S,
        soleH: 0.048 * S,
        rEye: 0.064 * 0.42 * S,
        rMedallion: 0.032 * S,
        rVial: 0.022 * S,
        rRoll: 0.042 * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.45, metalness: 0.02 });
    const matTunic = makeMat('mat_dwarf_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matDarkLeather = makeMat('mat_dwarf_dark_leather', 'secondary_trim', { color: pal.darkLeather, roughness: 0.76, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_dwarf_brass', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.32 });
    const matIron = makeMat('mat_dwarf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matHair = makeMat('mat_dwarf_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_dwarf_vial_glass', 'glass_clear', {
        color: '#D4F1FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGem = makeMat('mat_dwarf_accent_core', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('decal_guild_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B241E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E0B45A';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8C56E';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - h * 0.28);
        ctx2d.lineTo(cx + w * 0.12, cy + h * 0.04);
        ctx2d.lineTo(cx, cy + h * 0.28);
        ctx2d.lineTo(cx - w * 0.12, cy + h * 0.04);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#3FE06B';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.22, cy - h * 0.08);
        ctx2d.lineTo(cx + w * 0.22, cy - h * 0.08);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shadow_guild;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_dwarf_tunic) matByName.mat_dwarf_tunic.color.set(p.tunic);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_dark_leather) matByName.mat_dwarf_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.metal);
        if (matByName.mat_dwarf_iron) matByName.mat_dwarf_iron.color.set(p.iron);
        if (matByName.mat_dwarf_skin) matByName.mat_dwarf_skin.color.set(p.skin);
        if (matByName.mat_dwarf_hair) matByName.mat_dwarf_hair.color.set(p.hair);
        if (matByName.mat_dwarf_accent_core) {
            matByName.mat_dwarf_accent_core.color.set(g);
            setDayEmissive(matByName.mat_dwarf_accent_core, g, 0.28);
            setNightEmissive(matByName.mat_dwarf_accent_core, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTunic));
    trunk.torsoPivot.add(torsoMesh);

    const jerkinGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.022 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_jerkin', jerkinGeo, matLeather)));
    jerkinGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const ribY = L.torsoH * (0.34 + i * 0.16);
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.016 * S, ribY + 0.016 * S, {
            isTrimBand: true, clearance: 0.016 * S, thickness: 0.010 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`brigandine_rib_${i + 1}`, ribGeo, matDarkLeather)));
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matDarkLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('char_belt_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric Left Hip Thieves' Pouch
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.095 * S, 0.078 * S, 0.018 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.set(0, Math.PI * 0.44, -0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.068 * S, 0.040 * S, 0.084 * S, 0.012 * S, 2, 2.3);
    const flapMesh = makeMesh('hip_pouch_flap_l', flapGeo, matDarkLeather);
    flapMesh.position.set(0, 0.032 * S, 0.004 * S);
    pouchMesh.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const claspMesh = makeMesh('hip_pouch_clasp_l', claspGeo, matMetal, false);
    claspMesh.position.set(0.032 * S, 0.010 * S, 0.002 * S);
    pouchMesh.add(claspMesh);
    claspGeo.dispose();

    // Asymmetric Right Hip Poison Vial (Closed Glass + Opaque Emissive Core)
    const vialPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, -Math.PI * 0.42, 0.022 * S);
    const vialGlassGeo = makeLatheProfile([
        [0, 0], [L.rVial * 0.72, 0.004 * S], [L.rVial, 0.022 * S], [L.rVial * 0.96, 0.056 * S],
        [L.rVial * 0.46, 0.072 * S], [L.rVial * 0.50, 0.088 * S], [0, 0.088 * S]
    ], 12);
    const vialGlass = markNamedPart(makeMesh('poison_vial_glass_r', vialGlassGeo, matGlass, false));
    vialGlass.position.set(vialPos[0], vialPos[1] - 0.048 * S, vialPos[2]);
    vialGlass.rotation.set(0.10, 0, 0.16);
    trunk.torsoPivot.add(vialGlass);
    vialGlassGeo.dispose();

    const vialCoreGeo = makeLatheProfile([
        [0, 0.007 * S], [L.rVial * 0.76, 0.014 * S], [L.rVial * 0.74, 0.050 * S], [0, 0.052 * S]
    ], 10);
    const vialCore = makeMesh('poison_vial_core_r', vialCoreGeo, matGem, false);
    vialGlass.add(vialCore);
    vialCoreGeo.dispose();

    const vialCapGeo = makeLatheProfile([
        [0, 0.082 * S], [L.rVial * 0.56, 0.084 * S], [L.rVial * 0.48, 0.104 * S], [0, 0.106 * S]
    ], 10);
    vialGlass.add(makeMesh('poison_vial_cap_r', vialCapGeo, matMetal, false));
    vialCapGeo.dispose();

    // Hero Asymmetry: Diagonal Rogue Bandolier + Guild Medallion Decal
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, 0.01 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.01 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.026 * S, strapWidth: 0.044 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matDarkLeather)));
    bandolierGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.58, 0.20, 0.022 * S);
    const medGeo = new THREE.CylinderGeometry(L.rMedallion, L.rMedallion, 0.014 * S, 16);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('bandolier_medallion', medGeo, matMetal));
    medMesh.position.set(medPos[0], medPos[1], medPos[2]);
    medMesh.rotation.set(0, 0.20, 0);
    trunk.torsoPivot.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('decal_guild_crest', medMesh, matGuildDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: medMesh
    });

    for (let i = 0; i < 3; i++) {
        const t = 0.25 + i * 0.24;
        const rPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * (0.26 + t * 0.52), -0.34 + t * 0.68, 0.022 * S);
        const rivetGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
        rivetGeo.rotateX(Math.PI * 0.5);
        const rivet = makeMesh(`bandolier_rivet_${i}`, rivetGeo, matMetal, false);
        rivet.position.set(rPos[0], rPos[1], rPos[2]);
        trunk.torsoPivot.add(rivet);
        rivetGeo.dispose();
    }

    // Back-3/4 Focal Anchor: Waist Tool Roll + Angled Crossed Dagger Sheaths
    const backWaistSlice = torsoSpec.evalOuterAtY(0.11 * S, 0.018 * S);
    const rollGeo = makeLatheProfile([
        [0, -0.11 * S], [L.rRoll, -0.105 * S], [L.rRoll * 1.04, 0], [L.rRoll, 0.105 * S], [0, 0.11 * S]
    ], 14);
    rollGeo.rotateZ(Math.PI * 0.5);
    const backRoll = markNamedPart(makeMesh('back_tool_roll', rollGeo, matLeather));
    backRoll.position.set(0, 0.11 * S, -(backWaistSlice.rz + L.rRoll * 0.72));
    trunk.torsoPivot.add(backRoll);
    rollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const capGeo = makeLatheProfile([
            [0, 0], [L.rRoll * 1.06, 0.004 * S], [L.rRoll * 1.06, 0.022 * S], [0, 0.024 * S]
        ], 12);
        capGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const capMesh = makeMesh(`back_roll_cap_${tag}`, capGeo, matMetal);
        capMesh.position.set(sgn * 0.095 * S, 0, 0);
        backRoll.add(capMesh);
        capGeo.dispose();

        const strapGeo = makeRoundedBox(0.022 * S, L.rRoll * 2.18, L.rRoll * 2.18, 0.006 * S, 2, 2.3);
        const strapMesh = makeMesh(`back_roll_strap_${tag}`, strapGeo, matDarkLeather);
        strapMesh.position.set(sgn * 0.056 * S, 0, 0);
        backRoll.add(strapMesh);
        strapGeo.dispose();

        const sheathGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.4, 0.76), 0.10);
        const sheathMesh = markNamedPart(makeMesh(`back_sheath_${tag}`, sheathGeo, matDarkLeather));
        sheathMesh.position.set(sgn * 0.032 * S, trunk.toUpperTorsoY(L.torsoH * 0.58), -(L.torsoD * 0.5 + 0.042 * S + (sgn > 0 ? 0.012 * S : 0)));
        sheathMesh.rotation.set(0.04, 0, sgn * 0.42);
        trunk.upperTorsoHost.add(sheathMesh);
        sheathGeo.dispose();

        const chapeGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4);
        const chapeMesh = makeMesh(`back_chape_${tag}`, chapeGeo, matMetal);
        chapeMesh.position.set(0, 0.105 * S, 0);
        sheathMesh.add(chapeMesh);
        chapeGeo.dispose();
    }

    // Neck Bridge & Vinyl Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.060 * S, 0.066 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -L.rEye * 0.22
        });

        // Thick Dwarven Eyebrows
        const b0 = evalVinylHeadPoint(L.headH, sgn * 9, 13, 0.010 * S);
        const b1 = evalVinylHeadPoint(L.headH, sgn * 22, 16, 0.012 * S);
        const b2 = evalVinylHeadPoint(L.headH, sgn * 35, 13, 0.008 * S);
        const browGeo = makeTaperedTube(
            [[b0[0], headCenterY + b0[1], b0[2]], [b1[0], headCenterY + b1[1], b1[2]], [b2[0], headCenterY + b2[1], b2[2]]],
            [0.015 * S, 0.018 * S, 0.010 * S], 10, 8
        );
        trunk.headPivot.add(makeMesh(`brow_${tag}`, browGeo, matHair));
        browGeo.dispose();

        // Sculpted Swept Mustache
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.014 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 22, -25, 0.018 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 40, -32, 0.016 * S);
        const mustGeo = makeTaperedTube(
            [[m0[0], headCenterY + m0[1], m0[2]], [m1[0], headCenterY + m1[1], m1[2]], [m2[0], headCenterY + m2[1], m2[2]]],
            [0.020 * S, 0.024 * S, 0.010 * S], 10, 8
        );
        trunk.headPivot.add(makeMesh(`mustache_${tag}`, mustGeo, matHair));
        mustGeo.dispose();
    }

    // Dwarven Sculpted Beard Core (Synced to Facial Morphs) + Dual Skinned Braids
    const chinPt = evalVinylHeadPoint(L.headH, 0, -48, 0.014 * S);
    const beardGeo = makeImplicitBlob([
        { pos: [0, 0.010 * S, 0.006 * S], r: [0.105 * S, 0.072 * S, 0.072 * S] },
        { pos: [0.075 * S, 0.036 * S, -0.020 * S], r: [0.056 * S, 0.056 * S, 0.052 * S] },
        { pos: [-0.075 * S, 0.036 * S, -0.020 * S], r: [0.056 * S, 0.056 * S, 0.052 * S] },
        { pos: [0, -0.052 * S, 0.016 * S], r: [0.088 * S, 0.068 * S, 0.058 * S] }
    ], { resolution: 16, blend: 0.035 * S, creaseAO: 0.16 });
    const beardCore = markNamedPart(makeMesh('dwarf_beard_core', beardGeo, matHair));
    beardCore.position.set(0, headCenterY + chinPt[1], chinPt[2]);
    trunk.headPivot.add(beardCore);
    beardGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: roleProfile.mouthStyle,
        extraFeatureMeshes: [{ mesh: beardCore, partRole: 'beard' }]
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const braidPivot = makeBonePivot(`braid_${tag}_pivot`, trunk.headPivot, [
            sgn * 0.048 * S,
            headCenterY + chinPt[1] - 0.052 * S,
            chinPt[2] + 0.016 * S
        ], {
            role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 35], z: [-22, 22] }
        });
        const braidRig = makeSkinnedTube(`dwarf_braid_${tag}`, [
            [0, 0.012 * S, 0],
            [sgn * 0.012 * S, -0.085 * S, 0.024 * S],
            [sgn * 0.016 * S, -0.175 * S, 0.026 * S],
            [sgn * 0.008 * S, -0.245 * S, 0.016 * S]
        ], [0.030 * S, 0.026 * S, 0.020 * S, 0.012 * S], matHair, {
            boneCount: 2, bonePrefix: `braid_${tag}`, parent: braidPivot, pinRoot: true, tubularSeg: 12, radialSeg: 8
        });
        const beadGeo = makeLatheProfile([
            [0, -0.022 * S], [0.022 * S, -0.018 * S], [0.026 * S, 0], [0.022 * S, 0.018 * S], [0, 0.022 * S]
        ], 10);
        const beadMesh = makeMesh(`braid_clasp_${tag}`, beadGeo, matMetal);
        beadMesh.position.set(0, 0.014 * S, 0);
        braidRig.tipBone.add(beadMesh);
        beadGeo.dispose();
    }

    // Headgear Styles (assassin_cowl | bandana_bare | shadow_mask)
    if (headgearStyle === 'assassin_cowl' || headgearStyle === 'shadow_mask') {
        const underHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        underHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(underHair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', faceOpenHalfWDeg: 56, faceTopElevDeg: 26, faceBotElevDeg: -38,
            browPeak: 0.032 * S, browOverhang: 0.028 * S, tailLength: 0.16 * S, shoulderFlare: 0.04 * S
        });
        const hoodMesh = markNamedPart(makeMesh('rogue_hood', hoodGeo, matTunic));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        if (headgearStyle === 'shadow_mask') {
            const mkPts = [];
            for (const az of [-40, -20, 0, 20, 40]) {
                const pt = evalVinylHeadPoint(L.headH, az, az === 0 ? -16 : -22, 0.020 * S);
                mkPts.push([pt[0], headCenterY + pt[1], pt[2]]);
            }
            const maskGeo = makeTaperedTube(mkPts, [0.022 * S, 0.028 * S, 0.032 * S, 0.028 * S, 0.022 * S], 14, 8, { profile: 'strap', aspect: 0.45 });
            trunk.headPivot.add(markNamedPart(makeMesh('rogue_face_mask', maskGeo, matDarkLeather)));
            maskGeo.dispose();

            const monoPt = evalVinylHeadPoint(L.headH, 22, -3, 0.022 * S);
            const monoRingGeo = new THREE.TorusGeometry(L.rEye * 1.18, 0.0055 * S, 8, 16);
            const monoRing = markNamedPart(makeMesh('rogue_monocle_ring', monoRingGeo, matMetal));
            monoRing.position.set(monoPt[0], headCenterY + monoPt[1], monoPt[2]);
            monoRing.rotation.set(0, 0.36, 0);
            trunk.headPivot.add(monoRing);
            monoRingGeo.dispose();

            const monoLensGeo = new THREE.CylinderGeometry(L.rEye * 1.08, L.rEye * 1.08, 0.005 * S, 14);
            monoLensGeo.rotateX(Math.PI * 0.5);
            monoRing.add(makeMesh('rogue_monocle_lens', monoLensGeo, matGem, false));
            monoLensGeo.dispose();
        }
    } else {
        const bareHair = buildStylizedHairstyle(L.headH, 'short_crop', matHair);
        bareHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(bareHair.group);

        const bandPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 24, 0.026 * S);
            bandPts.push([pt[0], headCenterY + pt[1], pt[2]]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.42 });
        trunk.headPivot.add(markNamedPart(makeMesh('rogue_headband', bandGeo, matTunic)));
        bandGeo.dispose();

        const knotPt = evalVinylHeadPoint(L.headH, 180, 22, 0.032 * S);
        const knotGeo = makeRoundedBox(0.044 * S, 0.038 * S, 0.034 * S, 0.010 * S, 2, 2.4);
        const knotMesh = makeMesh('headband_knot', knotGeo, matTunic);
        knotMesh.position.set(knotPt[0], headCenterY + knotPt[1], knotPt[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tailGeo = makeTaperedTube([
                [knotPt[0], headCenterY + knotPt[1], knotPt[2]],
                [knotPt[0] + sgn * 0.04 * S, headCenterY + knotPt[1] - 0.06 * S, knotPt[2] - 0.05 * S],
                [knotPt[0] + sgn * 0.07 * S, headCenterY + knotPt[1] - 0.14 * S, knotPt[2] - 0.08 * S]
            ], [0.016 * S, 0.020 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.32 });
            trunk.headPivot.add(makeMesh(`headband_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matTunic));
            tailGeo.dispose();
        }
    }

    // Skinned Arms, Leather Bracers, Pauldrons & Gloved Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.045 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const bBuckleGeo = makeRoundedBox(0.018 * S, 0.036 * S, 0.026 * S, 0.005 * S, 2, 2.4);
        const bBuckle = makeMesh(`bracer_buckle_${side}`, bBuckleGeo, matMetal);
        bBuckle.position.set(sgn * 0.058 * S, -L.lowerArmLen * 0.50, 0);
        arm.lowerAttachFrame.add(bBuckle);
        bBuckleGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matDarkLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if ((pauldronsTier >= 2 && side === 'l') || pauldronsTier >= 3) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matIron : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(0.024 * S, 0.020 * S, 0.095 * S, 0.006 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matMetal);
            trimMesh.position.set(sgn * (pW * 0.44), 0.036 * S, 0);
            trimMesh.rotation.set(0, 0, -sgn * 0.38);
            pPivot.add(trimMesh);
            trimGeo.dispose();
        } else if (side === 'l') {
            const capGeo = makeCurvedPatch(0.10 * S, 0.105 * S, 0.016 * S, 2.2 / Math.max(0.05, 0.10 * S), 1.2 / Math.max(0.05, 0.105 * S), { oval: 0.78 });
            const capMesh = makeMesh('shoulder_guard_l', capGeo, matDarkLeather);
            capMesh.rotation.set(-Math.PI * 0.5, 0, -0.40);
            capMesh.position.set(L.shoulderHalfW + 0.018 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            trunk.upperTorsoHost.add(capMesh);
            capGeo.dispose();
        }
    }

    // Skinned Legs, Knee Pads, Asymmetric Thigh Holster & Dwarven Boots
    let rightLegBone = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matDarkLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperLegSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-46, 46], y: [-24, 24], z: side === 'l' ? [-14, 34] : [-34, 14] } };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.076 * S, 0.072 * S, 0.016 * S, 2.4 / Math.max(0.04, 0.076 * S), 1.6 / Math.max(0.04, 0.072 * S), { oval: 0.76 }), 0.10);
        const kneeMesh = makeMesh(`knee_pad_${side}`, kneeGeo, matIron);
        kneeMesh.position.set(0, -L.upperLegLen + 0.012 * S, 0.062 * S);
        leg.upperAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        if (side === 'r') {
            rightLegBone = leg.upperBone;
            const tStrapGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.28, yEndFrac: 0.56, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
            leg.upperAttachFrame.add(makeMesh('thigh_strap_r', tStrapGeo, matLeather));
            tStrapGeo.dispose();

            const tSheathGeo = makeRoundedBox(0.026 * S, 0.145 * S, 0.042 * S, 0.007 * S, 2, 2.4, 0.78);
            const tSheath = markNamedPart(makeMesh('thigh_sheath_r', tSheathGeo, matLeather));
            tSheath.position.set(-0.082 * S, -L.upperLegLen * 0.46, 0.008 * S);
            leg.upperAttachFrame.add(tSheath);
            tSheathGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDarkLeather, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Rogue Neck Scarf (Asymmetric Right-Side Trailing Tail)
    buildHumanoidScarf(torsoSpec, trunk, matTunic, {
        scale: S, side: 'r', hasFrontDrape: false, tailLen: 0.34 * S, tailFlareZ: -0.08 * S, tasselMat: matMetal
    });

    // Mandatory + Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    if (rightLegBone) {
        addSocket('thigh_holster_r', rightLegBone, [-0.095 * S, -L.upperLegLen * 0.46, 0.01 * S], [0, -Math.PI * 0.5, 0], {
            accepts: ['weapon_melee']
        });
    }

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