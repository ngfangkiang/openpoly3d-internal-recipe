// Asset: tiefling_warlock | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid (vinyl_chibi 4.2x)
// Features: curved horns, pointed ears, skinned spade tail, occult robe/hood/circlet, skinned cape

export const meta = {
    id: 'tiefling_warlock',
    name: 'Tiefling Warlock',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'tiefling', 'warlock', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_pact', options: ['crimson_pact', 'abyssal_amethyst', 'ashen_hex'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'horned_circlet', options: ['horns_bare', 'hooded_cowl', 'horned_circlet'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Pact', values: { colorway: 'crimson_pact', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'horned_circlet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Acolyte', values: { colorway: 'ashen_hex', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'horns_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archfiend Sovereign', values: { colorway: 'abyssal_amethyst', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'horned_circlet', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Eldritch Eclipse', values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'hooded_cowl', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shadowed Cultist', values: { colorway: 'ashen_hex', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'hooded_cowl', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['eldritch_pact_staff', 'grimoire_of_shadows', 'arcane_ritual_circle', 'gothic_warlock_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, bindAutoSkinByAxis, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_pact', 'abyssal_amethyst', 'ashen_hex'], 'crimson_pact');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horns_bare', 'hooded_cowl', 'horned_circlet'], 'horned_circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_pact: {
            skin: '#C4515C', blush: '#E87A82', robe: '#2B2233', cape: '#6E2236',
            leather: '#4A3128', hair: '#23202A', horn: '#3D323A', metal: '#D4A24C',
            iron: '#3A414A', gem: '#FF3B6B'
        },
        abyssal_amethyst: {
            skin: '#8F6FA8', blush: '#C892D4', robe: '#1F2638', cape: '#4B2A63',
            leather: '#352B3D', hair: '#252834', horn: '#2E2B38', metal: '#C8B078',
            iron: '#343B46', gem: '#B84DFF'
        },
        ashen_hex: {
            skin: '#948C9C', blush: '#C49AA6', robe: '#2E343C', cape: '#3A4E48',
            leather: '#4E3B2E', hair: '#262A34', horn: '#47434A', metal: '#CFA052',
            iron: '#383E46', gem: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_pact;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLength: 0.68 * S
    });

    const matSkin = makeMat('mat_tief_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_tief_blush', 'organic_skin', { color: pal.blush, roughness: 0.48, metalness: 0.0 });
    const matRobe = makeMat('mat_tief_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCape = makeMat('mat_tief_cape', 'cloth_accent', { color: pal.cape, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_tief_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_tief_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matHorn = makeMat('mat_tief_horn', 'stone_mineral', { color: pal.horn, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone' });
    const matMetal = makeMat('mat_tief_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_tief_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matGem = makeMat('mat_tief_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalSigil = makeCanvasDecal('decal_pact_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1C1624';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a = -Math.PI * 0.5 + (i * 4 * Math.PI) / 5;
            const px = cx + Math.cos(a) * rOuter * 0.72;
            const py = cy + Math.sin(a) * rOuter * 0.72;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const decalTabard = makeCanvasDecal('decal_tabard_runes', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.04;
        ctx.strokeRect(w * 0.10, h * 0.08, w * 0.80, h * 0.84);
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w * 0.50, h * 0.78);
        ctx.lineTo(w * 0.28, h * 0.44);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.45, w * 0.11, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.26, w * 0.04, 0, Math.PI * 2);
        ctx.arc(w * 0.50, h * 0.68, w * 0.04, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 384, roughness: 0.65, metalness: 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_pact;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_tief_skin) matByName.mat_tief_skin.color.set(p.skin);
        if (matByName.mat_tief_blush) matByName.mat_tief_blush.color.set(p.blush);
        if (matByName.mat_tief_robe) matByName.mat_tief_robe.color.set(p.robe);
        if (matByName.mat_tief_cape) matByName.mat_tief_cape.color.set(p.cape);
        if (matByName.mat_tief_leather) matByName.mat_tief_leather.color.set(p.leather);
        if (matByName.mat_tief_hair) matByName.mat_tief_hair.color.set(p.hair);
        if (matByName.mat_tief_horn) matByName.mat_tief_horn.color.set(p.horn);
        if (matByName.mat_tief_metal) matByName.mat_tief_metal.color.set(p.metal);
        if (matByName.mat_tief_iron) matByName.mat_tief_iron.color.set(p.iron);
        if (matByName.mat_tief_gem) {
            matByName.mat_tief_gem.color.set(g);
            setDayEmissive(matByName.mat_tief_gem, g, 0.30);
            setNightEmissive(matByName.mat_tief_gem, g, 1.45);
        }
        if (matByName.decal_pact_sigil) {
            setDayEmissive(matByName.decal_pact_sigil, g, 0.18);
            setNightEmissive(matByName.decal_pact_sigil, g, 0.95);
        }
        if (matByName.decal_tabard_runes) {
            setDayEmissive(matByName.decal_tabard_runes, g, 0.14);
            setNightEmissive(matByName.decal_tabard_runes, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // Torso, Pelvis & Layered Warlock Vestments
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.78
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('warlock_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_coat', tunicGeo, matRobe)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.138 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('warlock_sash_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.096 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeBeveledExtrude([[0, 0.022 * S], [0.016 * S, 0], [0, -0.022 * S], [-0.016 * S, 0]], 0.014 * S, 0.004 * S);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Sculpted High Collar around Neck (separate from torso garment shell)
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0.068 * S, 0],
        [0.078 * S, 0.018 * S],
        [0.088 * S, 0.056 * S],
        [0.082 * S, 0.066 * S],
        [0.072 * S, 0.052 * S],
        [0.064 * S, 0.012 * S],
        [0.068 * S, 0]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('warlock_high_collar', collarGeo, matCape));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const throatClaspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0, 0.008 * S);
    const throatBroochGeo = makeLatheProfile([[0, -0.008 * S], [0.026 * S, -0.006 * S], [0.028 * S, 0.004 * S], [0.018 * S, 0.010 * S], [0, 0.012 * S]], 12);
    const throatBrooch = makeMesh('throat_clasp_brooch', throatBroochGeo, matMetal);
    throatBrooch.rotation.x = Math.PI * 0.5;
    throatBrooch.position.set(throatClaspPos[0], trunk.toUpperTorsoY(throatClaspPos[1]), throatClaspPos[2]);
    trunk.upperTorsoHost.add(throatBrooch);
    throatBroochGeo.dispose();

    const throatGem = makeMesh('throat_clasp_gem', new THREE.OctahedronGeometry(0.014 * S, 0), matGem, false);
    throatGem.position.set(throatClaspPos[0], trunk.toUpperTorsoY(throatClaspPos[1]), throatClaspPos[2] + 0.012 * S);
    trunk.upperTorsoHost.add(throatGem);

    // Hero Asymmetry 1: Diagonal Pact Bandolier + Circular Occult Medallion
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.42, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.18, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S,
        strapWidth: 0.036 * S, strapThick: 0.011 * S
    });
    const bandolierMesh = markNamedPart(makeMesh('arcane_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const medPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.36, 0.016 * S);
    const rMed = 0.036 * S;
    const medGeo = makeLatheProfile([[0, -0.008 * S], [rMed, -0.006 * S], [rMed * 1.04, 0.004 * S], [rMed * 0.92, 0.008 * S], [0, 0.008 * S]], 16);
    const medMesh = makeMesh('pact_medallion_bezel', medGeo, matMetal);
    medMesh.rotation.set(Math.PI * 0.5, 0, -0.34);
    medMesh.position.set(medPos[0], trunk.toUpperTorsoY(medPos[1]), medPos[2]);
    trunk.upperTorsoHost.add(medMesh);
    medGeo.dispose();
    mountSurfaceDecal('pact_medallion_sigil', medMesh, decalSigil, [rMed * 1.72, rMed * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const uVial of [0.28, 0.52]) {
        const vy = L.torsoH * (0.24 + uVial * 0.42);
        const vang = -0.58 + uVial * 0.72;
        const vp = torsoSpec.evalOuterSurfaceAt(vy, vang, 0.022 * S);
        const vialGeo = makeLatheProfile([[0, -0.024 * S], [0.012 * S, -0.020 * S], [0.013 * S, 0.010 * S], [0.008 * S, 0.020 * S], [0, 0.022 * S]], 10);
        const vial = makeMesh(`soul_vial_${Math.round(uVial * 10)}`, vialGeo, matGem, false);
        vial.position.set(vp[0], vp[1], vp[2]);
        vial.rotation.z = -0.35;
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();
    }

    // Hero Asymmetry 2: Hip Pact Grimoire (Left) & Brass Talisman Censer (Right)
    const hipOutL = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.52, 0.018 * S);
    const grimoireGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.14 * S, 0.115 * S, 0.009 * S, 2, 2.4), 0.10);
    const grimoireMesh = markNamedPart(makeMesh('hip_pact_grimoire', grimoireGeo, matLeather));
    grimoireMesh.position.set(hipOutL[0] + 0.012 * S, 0.02 * S, hipOutL[2] + 0.015 * S);
    grimoireMesh.rotation.set(0.08, 0.12, -0.14);
    trunk.hipsPivot.add(grimoireMesh);
    grimoireGeo.dispose();

    const grimClaspGeo = makeRoundedBox(0.050 * S, 0.032 * S, 0.026 * S, 0.005 * S, 2, 2.5);
    const grimClasp = makeMesh('grimoire_clasp', grimClaspGeo, matMetal);
    grimClasp.position.set(hipOutL[0] + 0.016 * S, 0.02 * S, hipOutL[2] + 0.062 * S);
    trunk.hipsPivot.add(grimClasp);
    grimClaspGeo.dispose();

    const hipOutR = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.52, 0.014 * S);
    const censerGeo = makeLatheProfile([
        [0, -0.048 * S], [0.016 * S, -0.032 * S], [0.026 * S, -0.008 * S],
        [0.024 * S, 0.016 * S], [0.012 * S, 0.034 * S], [0, 0.042 * S]
    ], 12);
    const censerMesh = makeMesh('hip_talisman_censer', censerGeo, matMetal);
    censerMesh.position.set(hipOutR[0] - 0.012 * S, -0.01 * S, hipOutR[2] + 0.012 * S);
    trunk.hipsPivot.add(censerMesh);
    censerGeo.dispose();

    const censerCore = makeMesh('censer_ember_core', new THREE.OctahedronGeometry(0.016 * S, 0), matGem, false);
    censerCore.position.set(hipOutR[0] - 0.012 * S, -0.014 * S, hipOutR[2] + 0.012 * S);
    trunk.hipsPivot.add(censerCore);

    // Front Occult Tabard (Skinned Cloth Sheet + Arcane Rune Decal)
    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.055 * S, hipSlice.rz + 0.034 * S], {
        role: 'cloth_anchor', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 18] }
    });
    const tabardGeo = makeSubdividedSheet(0.145 * S, 0.34 * S, 0.012 * S, {
        segX: 5, segY: 8, topWidthRatio: 0.84, bottomWidthRatio: 1.12, curveZ: 0.022 * S, wrapCurvX: 0.75, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('warlock_tabard', tabardGeo, matCape, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();
    if (tabardRig && tabardRig.mesh) {
        tabardRig.mesh.receiveShadow = false;
        markNamedPart(tabardRig.mesh);
        mountSurfaceDecal('tabard_rune_decal', tabardRig.mesh, decalTabard, [0.11 * S, 0.22 * S], {
            face: '+z', surfaceOffset: 0.0055, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });
    }

    // Head, Eyes, Blush, Facial Morphs, Pointed Ears, Curved Horns & Headgear
    const headMesh = markNamedPart(makeMesh('warlock_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'star',
            showLash: true, showEyelid: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.012 * S, 0.008 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    // Pointed Tiefling Ears (with asymmetric brass ear cuffs on left ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earRoot = evalVinylHeadPoint(L.headH, sgn * 86, -4, -0.018 * S);
        const earPts = [
            [earRoot[0], earRoot[1] + L.headH * 0.46, earRoot[2]],
            [earRoot[0] + sgn * 0.048 * S, earRoot[1] + L.headH * 0.46 + 0.016 * S, earRoot[2] - 0.018 * S],
            [earRoot[0] + sgn * 0.098 * S, earRoot[1] + L.headH * 0.46 + 0.038 * S, earRoot[2] - 0.042 * S],
            [earRoot[0] + sgn * 0.128 * S, earRoot[1] + L.headH * 0.46 + 0.056 * S, earRoot[2] - 0.058 * S]
        ];
        const earGeo = makeTaperedTube(earPts, [0.024 * S, 0.020 * S, 0.012 * S, 0.003 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.62, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`tiefling_ear_${side}`, earGeo, matSkin)));
        earGeo.dispose();

        if (side === 'l') {
            for (let cIdx = 0; cIdx < 2; cIdx++) {
                const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 6, 12);
                const ring = makeMesh(`ear_cuff_l_${cIdx}`, ringGeo, matMetal);
                ring.position.set(
                    earRoot[0] + (0.068 + cIdx * 0.022) * S,
                    earRoot[1] + L.headH * 0.46 + (0.024 + cIdx * 0.010) * S,
                    earRoot[2] - (0.028 + cIdx * 0.010) * S
                );
                ring.rotation.set(0.25, 0.65, 0.35);
                trunk.headPivot.add(ring);
                ringGeo.dispose();
            }
        }
    }

    // Swept Curved Tiefling Horns + Asymmetric Brass Horn Rings
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hBase = evalVinylHeadPoint(L.headH, sgn * 32, 36, -0.022 * S);
        const hY0 = hBase[1] + L.headH * 0.46;
        const hornPts = [
            [hBase[0], hY0, hBase[2]],
            [hBase[0] + sgn * 0.052 * S, hY0 + 0.072 * S, hBase[2] + 0.014 * S],
            [hBase[0] + sgn * 0.118 * S, hY0 + 0.128 * S, hBase[2] - 0.048 * S],
            [hBase[0] + sgn * 0.158 * S, hY0 + 0.142 * S, hBase[2] - 0.128 * S],
            [hBase[0] + sgn * 0.142 * S, hY0 + 0.186 * S, hBase[2] - 0.172 * S],
            [hBase[0] + sgn * 0.104 * S, hY0 + 0.244 * S, hBase[2] - 0.148 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.029 * S, 0.023 * S, 0.017 * S, 0.011 * S, 0.004 * S], 18, 10, {
            profile: 'round', capEnds: true
        });
        trunk.headPivot.add(markNamedPart(makeMesh(`tiefling_horn_${side}`, hornGeo, matHorn)));
        hornGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 6, 14);
        const band = makeMesh(`horn_band_${side}`, bandGeo, matMetal);
        band.position.set(hBase[0] + sgn * 0.084 * S, hY0 + 0.102 * S, hBase[2] - 0.016 * S);
        band.rotation.set(0.62, sgn * 0.58, sgn * 0.35);
        trunk.headPivot.add(band);
        bandGeo.dispose();

        if (side === 'r') {
            const charmGeo = new THREE.OctahedronGeometry(0.013 * S, 0);
            const charm = makeMesh('horn_pendant_gem', charmGeo, matGem, false);
            charm.position.set(hBase[0] + sgn * 0.092 * S, hY0 + 0.068 * S, hBase[2] - 0.014 * S);
            trunk.headPivot.add(charm);
            charmGeo.dispose();
        }
    }

    // Hairstyle & Headgear Variants
    const underHood = headgearStyle === 'hooded_cowl';
    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: !underHood, underHelmet: underHood
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'hooded_cowl') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.028 * S,
            browOverhang: 0.024 * S, tailLength: 0.15 * S, shoulderFlare: 0.026 * S
        });
        const hoodMesh = markNamedPart(makeMesh('warlock_hood', hoodGeo, matCape));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'horned_circlet') {
        const circPts = [];
        for (let i = -4; i <= 4; i++) {
            const az = i * 16;
            const el = 24 + (4 - Math.abs(i)) * 1.4;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.014 * S);
            circPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const circGeo = makeTaperedTube(circPts, [0.005 * S, 0.007 * S, 0.009 * S, 0.010 * S, 0.013 * S, 0.010 * S, 0.009 * S, 0.007 * S, 0.005 * S], 16, 6, {
            profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0]
        });
        trunk.headPivot.add(markNamedPart(makeMesh('warlock_circlet', circGeo, matMetal)));
        circGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, 0, 30, 0.020 * S);
        const crestGeo = makeBeveledExtrude([[0, 0.032 * S], [0.018 * S, 0], [0, -0.022 * S], [-0.018 * S, 0]], 0.012 * S, 0.004 * S);
        const crestGem = makeMesh('circlet_brow_gem', crestGeo, matGem, false);
        crestGem.position.set(browPt[0], browPt[1] + L.headH * 0.46, browPt[2]);
        trunk.headPivot.add(crestGem);
        crestGeo.dispose();
    }

    // Skinned Arms, Arcane Bracers, Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.92,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.016 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`arcane_bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const cuffRingGeo = new THREE.TorusGeometry(0.056 * S, 0.007 * S, 6, 14);
        const cuffRing = makeMesh(`bracer_trim_${side}`, cuffRingGeo, matMetal);
        cuffRing.rotation.x = Math.PI * 0.5;
        cuffRing.position.set(0, -L.lowerArmLen * 0.82, 0);
        arm.lowerAttachFrame.add(cuffRing);
        cuffRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const pSubGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.86, 0.105 * S, 0.016 * S, 2.5 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.11 * S), { oval: 0.76 }),
                    0.10
                );
                const pSub = makeMesh(`pauldron_lame_${side}`, pSubGeo, matCape);
                pSub.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                pSub.position.set(sgn * (pW * 0.52), -0.020 * S, 0);
                pPivot.add(pSub);
                pSubGeo.dispose();

                const pGem = makeMesh(`pauldron_gem_${side}`, new THREE.OctahedronGeometry(0.016 * S, 0), matGem, false);
                pGem.position.set(sgn * (pW * 0.36), 0.044 * S, 0.012 * S);
                pPivot.add(pGem);
            }
        }
    }

    // Skinned Legs & Stylized Warlock Boots
    const legLimits = { x: [-Math.round(36 * roleProfile.limitsScale), Math.round(36 * roleProfile.limitsScale)] };
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { ...leg.jointSpecs.upper.limitsDeg, ...legLimits } });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const shinCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.42,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`boot_cuff_${side}`, shinCuffGeo, matLeather));
        shinCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Skinned Back Cape (called AFTER tunic/belt/collar shells)
    buildHumanoidCape(torsoSpec, trunk, matCape, {
        scale: S, style: 'full_cape', length: 0.66 * S, flareZ: -0.11 * S,
        claspMat: matMetal, shoulderStrap: true
    });

    // Autonomous Skinned Tiefling Spade Tail (Bone -> Bone under hipsPivot)
    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.01 * S, -(hipSlice.rz + 0.008 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 32], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.08 * S, -0.10 * S],
        [-0.08 * S, -0.22 * S, -0.20 * S],
        [-0.21 * S, -0.27 * S, -0.24 * S],
        [-0.31 * S, -0.18 * S, -0.18 * S],
        [-0.34 * S, -0.05 * S, -0.10 * S]
    ];
    const tailRig = makeSkinnedTube('tiefling_tail', tailPts, [0.028 * S, 0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.009 * S], matSkin, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 20, radialSeg: 8
    });
    if (tailRig && tailRig.tipBone) {
        const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.072 * S],
            [0.036 * S, 0.006 * S],
            [0.016 * S, -0.014 * S],
            [0, 0.002 * S],
            [-0.016 * S, -0.014 * S],
            [-0.036 * S, 0.006 * S]
        ], 0.014 * S, 0.004 * S), 0.10);
        const spadeMesh = markNamedPart(makeMesh('tiefling_tail_spade', spadeGeo, matSkin));
        spadeMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
        spadeMesh.rotation.set(0.18, 0.55, 0.12);
        tailRig.tipBone.add(spadeMesh);
        spadeGeo.dispose();
    }

    // Standard + Role Sockets & Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [hipOutL[0] + 0.025 * S, 0.02 * S, hipOutL[2] + 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-(L.shoulderHalfW + 0.04 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.09 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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
            lowerArmLength: Number(L.lowerArmLen.toFixed(4)),
            tailLength: Number(L.tailLength.toFixed(4))
        }
    });
}