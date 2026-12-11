// Asset: innkeeper | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Tavern Innkeeper · Hybrid Soft-Rigged Biped Humanoid (1.75 m)

export const meta = {
    id: 'innkeeper',
    name: 'Tavern Innkeeper',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'npc_vendor', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'innkeeper', 'tavern', 'villager', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hearth_amber', options: ['hearth_amber', 'oak_tavern', 'midnight_cellar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.28, step: 0.06 },
        apronStyle: { type: 'select', group: 'structure', default: 'full_bib', options: ['full_bib', 'waist_half', 'vest_only'] },
        headgearStyle: { type: 'select', group: 'structure', default: 'flat_cap', options: ['flat_cap', 'bandana', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hearth Keeper', values: { colorway: 'hearth_amber', accentColor: '', buildWidth: 1.12, apronStyle: 'full_bib', headgearStyle: 'flat_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Barkeep', values: { colorway: 'oak_tavern', accentColor: '', buildWidth: 0.92, apronStyle: 'vest_only', headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Brewer', values: { colorway: 'hearth_amber', accentColor: '', buildWidth: 1.28, apronStyle: 'full_bib', headgearStyle: 'flat_cap', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Last Call', values: { colorway: 'midnight_cellar', accentColor: '#FF9E2C', buildWidth: 1.12, apronStyle: 'full_bib', headgearStyle: 'bandana', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cellar Host', values: { colorway: 'oak_tavern', accentColor: '#D4A24C', buildWidth: 1.04, apronStyle: 'waist_half', headgearStyle: 'bandana', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_ale_mug', 'tavern_counter_bar', 'hanging_tavern_sign', 'oak_ale_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeBeveledExtrude, bakeConvexEdgeHighlight, makeVinylHead, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        evalVinylHeadPoint, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hearth_amber', 'oak_tavern', 'midnight_cellar'], 'hearth_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.28, 1.12);
    const apronStyle = pick(options.apronStyle, ['full_bib', 'waist_half', 'vest_only'], 'full_bib');
    const headgearStyle = pick(options.headgearStyle, ['flat_cap', 'bandana', 'none'], 'flat_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, apronStyle, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        hearth_amber: {
            vest: '#8E3B2E', shirt: '#F5EAD6', apron: '#E6D5B8', pants: '#4B443E',
            leather: '#5A3A22', sole: '#2D241E', metal: '#D4A24C', skin: '#F4C6A8',
            hair: '#5A3622', cap: '#6B4226', towel: '#C93B4B', glow: '#FF9E2C', eye: '#5C7A4B'
        },
        oak_tavern: {
            vest: '#3B6E4C', shirt: '#FFF6E5', apron: '#DFD2BC', pants: '#3E424B',
            leather: '#6E4726', sole: '#2A2624', metal: '#D4A24C', skin: '#F2C1A0',
            hair: '#3B2820', cap: '#4B5B46', towel: '#B85D3B', glow: '#FFB84D', eye: '#4F6D8A'
        },
        midnight_cellar: {
            vest: '#2F3D58', shirt: '#E9E2D4', apron: '#C8BFA8', pants: '#2A2E38',
            leather: '#442D1E', sole: '#1E1B1A', metal: '#C9A45C', skin: '#EBC0A3',
            hair: '#2E2B34', cap: '#263044', towel: '#8E3B46', glow: '#FF9E2C', eye: '#6D8C7A'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.hearth_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S * (0.94 + (buildWidth - 1.0) * 0.35),
        hipY: 0.67 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.315 * S,
        lowerLegLen: 0.315 * S,
        soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rNeck: 0.058 * S,
        rLantern: 0.026 * S,
        rTowel: 0.028 * S
    });

    const matSkin = makeMat('mat_inn_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_inn_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matShirt = makeMat('mat_inn_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_inn_vest', 'cloth_accent', { color: pal.vest, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_inn_apron', 'primary_surface', { color: pal.apron, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_inn_pants', 'secondary_trim', { color: pal.pants, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_inn_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_inn_sole', 'stone_mineral', { color: pal.sole, roughness: 0.82, metalness: 0.02, microKind: 'rubber' });
    const matMetal = makeMat('mat_inn_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_inn_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matCap = makeMat('mat_inn_cap', 'cloth_accent', { color: pal.cap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matTowel = makeMat('mat_inn_towel', 'cloth_accent', { color: pal.towel, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_inn_glass', 'glass_clear', { color: '#FFE8B8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false });
    const matGlow = makeMat('mat_inn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_inn_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#4A2C1A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = '#F5EAD6';
        ctx.fillRect(cx - w * 0.14, cy - h * 0.14, w * 0.24, h * 0.30);
        ctx.strokeStyle = '#F5EAD6';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx + w * 0.12, cy + h * 0.01, w * 0.08, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx - w * 0.06, cy - h * 0.17, w * 0.09, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.03, cy - h * 0.19, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('INN', cx, cy + h * 0.32, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hearth_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_inn_vest) matByName.mat_inn_vest.color.set(p.vest);
        if (matByName.mat_inn_shirt) matByName.mat_inn_shirt.color.set(p.shirt);
        if (matByName.mat_inn_apron) matByName.mat_inn_apron.color.set(p.apron);
        if (matByName.mat_inn_pants) matByName.mat_inn_pants.color.set(p.pants);
        if (matByName.mat_inn_leather) matByName.mat_inn_leather.color.set(p.leather);
        if (matByName.mat_inn_metal) matByName.mat_inn_metal.color.set(p.metal);
        if (matByName.mat_inn_cap) matByName.mat_inn_cap.color.set(p.cap);
        if (matByName.mat_inn_towel) matByName.mat_inn_towel.color.set(p.towel);
        if (matByName.mat_inn_glow) {
            matByName.mat_inn_glow.color.set(g);
            setDayEmissive(matByName.mat_inn_glow, g, 0.28);
            setNightEmissive(matByName.mat_inn_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.05,
        hipFlare: 0.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.22 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, L.torsoH * 0.94, {
        openFrontDeg: 42,
        clearance: 0.014 * S,
        thickness: 0.016 * S,
        lapelFlare: 0.012 * S,
        hemFlare: 0.018 * S
    });
    const vestMesh = markNamedPart(makeMesh('innkeeper_vest', vestGeo, matVest));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const yBtn = L.torsoH * (0.36 + i * 0.22);
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(yBtn, sgn * 0.42, 0.002 * S);
            const btnGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.010 * S, 0.006 * S, 2, 2.4);
            const btn = makeMesh(`vest_btn_${sgn > 0 ? 'l' : 'r'}_${i}`, btnGeo, matMetal, false);
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            btn.rotation.y = sgn * 0.35;
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    for (let i = 0; i < 2; i++) {
        const yLace = L.torsoH * (0.68 + i * 0.08);
        const pL = torsoSpec.evalSurfaceAt(yLace, 0.18, 0.008 * S);
        const pR = torsoSpec.evalSurfaceAt(yLace, -0.18, 0.008 * S);
        const laceGeo = makeTaperedTube([pL, [0, yLace + 0.006 * S, (pL[2] + pR[2]) * 0.5 + 0.005 * S], pR], 0.0045 * S, 8, 6);
        trunk.torsoPivot.add(makeMesh(`shirt_lace_${i}`, laceGeo, matLeather, false));
        laceGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    const beltMesh = markNamedPart(makeMesh('char_belt', beltGeo, matLeather));
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.088 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.4), 0.12);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const bucklePinGeo = makeRoundedBox(0.026 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const bucklePin = makeMesh('belt_buckle_pin', bucklePinGeo, matLeather, false);
    bucklePin.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(bucklePin);
    bucklePinGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.72, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.15, 0.004 * S);
    const crossStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest',
        clearance: 0.026 * S,
        strapWidth: 0.036 * S,
        strapThick: 0.010 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('tavern_cross_strap', crossStrapGeo, matLeather)));
    crossStrapGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, 1.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.062 * S, 0.095 * S, 0.086 * S, 0.022 * S, 2, 2.35, 0.92);
    const pouchBody = markNamedPart(makeMesh('belt_coin_pouch_l', pouchGeo, matLeather));
    pouchBody.position.set(pouchPos[0], 0.04 * S, pouchPos[2]);
    pouchBody.rotation.z = 0.08;
    trunk.hipsPivot.add(pouchBody);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.068 * S, 0.038 * S, 0.090 * S, 0.014 * S, 2, 2.3);
    const pouchFlap = makeMesh('pouch_flap_l', pouchFlapGeo, matVest, false);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, 0.075 * S, pouchPos[2]);
    pouchFlap.rotation.z = 0.08;
    trunk.hipsPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.2);
    const pouchClasp = makeMesh('pouch_clasp_l', pouchClaspGeo, matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.034 * S, 0.058 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const keyHipPos = torsoSpec.evalOuterSurfaceAt(0.055 * S, -1.35, 0.010 * S);
    const keyRingGeo = makeTaperedTube([
        [0, 0.018 * S, 0], [0, 0.012 * S, 0.016 * S], [0, -0.014 * S, 0.014 * S],
        [0, -0.018 * S, -0.008 * S], [0, 0.006 * S, -0.016 * S]
    ], 0.004 * S, 10, 6, { closed: true });
    const keyRing = makeMesh('keyring_loop_r', keyRingGeo, matMetal, false);
    keyRing.position.set(keyHipPos[0] - 0.010 * S, 0.045 * S, keyHipPos[2]);
    trunk.hipsPivot.add(keyRing);
    keyRingGeo.dispose();

    for (let k = 0; k < 2; k++) {
        const keyShape = [
            [-0.006 * S, 0], [0.006 * S, 0], [0.006 * S, -0.048 * S],
            [0.018 * S, -0.048 * S], [0.018 * S, -0.058 * S], [0.006 * S, -0.058 * S],
            [0.006 * S, -0.068 * S], [0.016 * S, -0.068 * S], [0.016 * S, -0.076 * S],
            [-0.006 * S, -0.076 * S]
        ];
        const keyGeo = makeBeveledExtrude(keyShape, 0.006 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 });
        const keyMesh = makeMesh(`tavern_key_${k + 1}`, keyGeo, matMetal, false);
        keyMesh.position.set(keyHipPos[0] - 0.014 * S - k * 0.008 * S, 0.032 * S, keyHipPos[2] + (k === 0 ? 0.010 : -0.010) * S);
        keyMesh.rotation.set(k === 0 ? 0.14 : -0.12, 0.25 * k, -0.10);
        trunk.hipsPivot.add(keyMesh);
        keyGeo.dispose();
    }

    const lantPos = torsoSpec.evalOuterSurfaceAt(0.065 * S, -0.78, 0.022 * S);
    const lantHookGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const lantHook = makeMesh('belt_lantern_hook', lantHookGeo, matMetal, false);
    lantHook.position.set(lantPos[0], 0.088 * S, lantPos[2]);
    trunk.hipsPivot.add(lantHook);
    lantHookGeo.dispose();

    const lantCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.95, 0.016 * S],
        [L.rLantern * 0.45, 0.028 * S], [0, 0.032 * S]
    ], 12);
    const lantCap = makeMesh('belt_lantern_cap', lantCapGeo, matMetal);
    lantCap.position.set(lantPos[0], 0.056 * S, lantPos[2]);
    trunk.hipsPivot.add(lantCap);
    lantCapGeo.dispose();

    const lantGlassGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.90, 0], [L.rLantern * 1.02, 0.024 * S],
        [L.rLantern * 0.88, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const lantGlass = makeMesh('belt_lantern_glass', lantGlassGeo, matGlass, false);
    lantGlass.position.set(lantPos[0], 0.010 * S, lantPos[2]);
    trunk.hipsPivot.add(lantGlass);
    lantGlassGeo.dispose();

    const lantCoreGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.42, 0.006 * S], [L.rLantern * 0.46, 0.022 * S], [0, 0.036 * S]
    ], 10);
    const lantCore = makeMesh('belt_lantern_core', lantCoreGeo, matGlow, false);
    lantCore.position.set(lantPos[0], 0.016 * S, lantPos[2]);
    trunk.hipsPivot.add(lantCore);
    lantCoreGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.05, 0], [L.rLantern * 1.05, 0.012 * S], [0, 0.014 * S]
    ], 12);
    const lantBase = makeMesh('belt_lantern_base', lantBaseGeo, matMetal, false);
    lantBase.position.set(lantPos[0], 0.000 * S, lantPos[2]);
    trunk.hipsPivot.add(lantBase);
    lantBaseGeo.dispose();

    const backTowelPos = torsoSpec.evalOuterSurfaceAt(0.11 * S, Math.PI, 0.024 * S);
    const towelRollGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rTowel, -0.090 * S], [L.rTowel * 1.05, 0],
        [L.rTowel, 0.090 * S], [0, 0.095 * S]
    ], 14);
    const towelRoll = markNamedPart(makeMesh('back_towel_roll', towelRollGeo, matTowel));
    towelRoll.rotation.z = Math.PI * 0.5;
    towelRoll.position.set(0, backTowelPos[1], backTowelPos[2]);
    trunk.torsoPivot.add(towelRoll);
    towelRollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ringGeo = makeLatheProfile([
            [0, -0.010 * S], [L.rTowel * 1.14, -0.010 * S], [L.rTowel * 1.14, 0.010 * S], [0, 0.010 * S]
        ], 12);
        const ring = makeMesh(`back_towel_strap_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matLeather, false);
        ring.rotation.z = Math.PI * 0.5;
        ring.position.set(sgn * 0.052 * S, backTowelPos[1], backTowelPos[2]);
        trunk.torsoPivot.add(ring);
        ringGeo.dispose();
    }

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.62, Math.PI, 0.004 * S);
    const backMedallionGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.048 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const backMedallion = markNamedPart(makeMesh('back_tavern_medallion', backMedallionGeo, matMetal));
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2]);
    trunk.upperTorsoHost.add(backMedallion);
    backMedallionGeo.dispose();

    mountSurfaceDecal('back_tavern_crest', backMedallion, matCrestDecal, [0.082 * S, 0.082 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: backMedallion
    });

    if (apronStyle === 'full_bib') {
        const bibW = L.torsoW * 0.56;
        const bibH = L.torsoH * 0.66;
        const bibGeo = makeCurvedPatch(bibW, bibH, 0.014 * S, 1.35 / Math.max(0.08, bibW), 0.35 / Math.max(0.08, bibH), { segX: 8, segY: 6, oval: 0.12 });
        const bibPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.48, 0, 0.010 * S);
        const bibMesh = markNamedPart(makeMesh('apron_bib', bibGeo, matApron));
        bibMesh.position.set(0, bibPos[1], bibPos[2]);
        trunk.torsoPivot.add(bibMesh);
        bibGeo.dispose();

        const neckStrapPts = [
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.42, 0.012 * S),
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.94, 0.85, 0.014 * S),
            [0, L.torsoH * 0.98, -L.rNeck * 1.25],
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.94, -0.85, 0.014 * S),
            torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, -0.42, 0.012 * S)
        ];
        const neckStrapGeo = makeTaperedTube(neckStrapPts, 0.009 * S, 16, 6, { profile: 'strap', aspect: 0.55 });
        trunk.torsoPivot.add(makeMesh('apron_neck_strap', neckStrapGeo, matLeather, false));
        neckStrapGeo.dispose();

        const pocketGeo = makeRoundedBox(bibW * 0.68, 0.085 * S, 0.018 * S, 0.007 * S, 2, 2.3);
        const pocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.36, 0, 0.018 * S);
        const pocketMesh = makeMesh('apron_chest_pocket', pocketGeo, matApron);
        pocketMesh.position.set(0, pocketPos[1], pocketPos[2]);
        trunk.torsoPivot.add(pocketMesh);
        pocketGeo.dispose();

        mountSurfaceDecal('apron_pocket_crest', pocketMesh, matCrestDecal, [0.062 * S, 0.062 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: pocketMesh
        });
    }

    if (apronStyle === 'full_bib' || apronStyle === 'waist_half') {
        const apronPivot = makeBonePivot('apron_pivot', trunk.hipsPivot, [0, 0.055 * S, pelvisD * 0.5 + 0.018 * S], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 16], y: [-15, 15], z: [-15, 15] }
        });
        const skirtW = pelvisW * 0.88;
        const skirtH = apronStyle === 'full_bib' ? 0.34 * S : 0.25 * S;
        const apronSkirtGeo = makeSubdividedSheet(skirtW, skirtH, 0.012 * S, {
            segX: 8,
            segY: 6,
            topWidthRatio: 1.0,
            bottomWidthRatio: 1.14,
            wrapCurvX: 1.5,
            curveZ: 0.022 * S,
            pleatAmp: 0.006 * S,
            pleatCount: 4,
            centered: false
        });
        const apronRig = bindAutoSkinByAxis('apron_skirt', apronSkirtGeo, matApron, {
            boneCount: 2,
            bonePrefix: 'apron_hem',
            axis: 'y',
            invert: true,
            pinRoot: true,
            parent: apronPivot
        });
        if (apronRig && apronRig.bones) {
            apronRig.bones.forEach((b) => registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-28, 14], z: [-12, 12] }
            }));
        }
        apronSkirtGeo.dispose();

        const bowPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, Math.PI, 0.012 * S);
        const bowKnotGeo = makeRoundedBox(0.032 * S, 0.028 * S, 0.022 * S, 0.008 * S, 2, 2.3);
        const bowKnot = makeMesh('apron_tie_knot', bowKnotGeo, matApron, false);
        bowKnot.position.set(0, bowPos[1], bowPos[2]);
        trunk.torsoPivot.add(bowKnot);
        bowKnotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tiePts = [
                [sgn * 0.010 * S, bowPos[1], bowPos[2]],
                [sgn * 0.048 * S, bowPos[1] - 0.032 * S, bowPos[2] - 0.018 * S],
                [sgn * 0.056 * S, bowPos[1] - 0.095 * S, bowPos[2] - 0.012 * S]
            ];
            const tieGeo = makeTaperedTube(tiePts, [0.010 * S, 0.013 * S, 0.008 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
            trunk.torsoPivot.add(makeMesh(`apron_tie_tail_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matApron, false));
            tieGeo.dispose();
        }
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(L.rNeck * 0.96, L.rNeck * 1.08, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (const sgn of [-1, 1]) {
        const cPts = [
            [sgn * 0.022 * S, trunk.toUpperTorsoY(L.torsoH - 0.006 * S), L.rNeck * 1.15],
            [sgn * (L.rNeck * 1.28), trunk.toUpperTorsoY(L.torsoH + 0.006 * S), L.rNeck * 0.35],
            [sgn * (L.rNeck * 1.08), trunk.toUpperTorsoY(L.torsoH + 0.014 * S), -L.rNeck * 0.95]
        ];
        const collarGeo = makeTaperedTube(cPts, [0.018 * S, 0.022 * S, 0.016 * S], 10, 6, { profile: 'ribbon', aspect: 0.55 });
        trunk.upperTorsoHost.add(makeMesh(`shirt_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matShirt, false));
        collarGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye,
            irisColor: pal.eye,
            pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -L.rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.010 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`blush_${tag}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -0.001 * S
        });
        blushGeo.dispose();

        const bP0 = evalVinylHeadPoint(L.headH, sgn * 12, 12, 0.007 * S);
        const bP1 = evalVinylHeadPoint(L.headH, sgn * 23, 15, 0.009 * S);
        const bP2 = evalVinylHeadPoint(L.headH, sgn * 34, 11, 0.006 * S);
        const browGeo = makeTaperedTube([bP0, bP1, bP2], [0.010 * S, 0.013 * S, 0.008 * S], 8, 6);
        const browMesh = makeMesh(`brow_${tag}`, browGeo, matHair, false);
        browMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(browMesh);
        browGeo.dispose();
    }

    const beardExtras = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const m0 = evalVinylHeadPoint(L.headH, sgn * 4, -22, 0.012 * S);
        const m1 = evalVinylHeadPoint(L.headH, sgn * 22, -25, 0.016 * S);
        const m2 = evalVinylHeadPoint(L.headH, sgn * 40, -21, 0.018 * S);
        const m3 = evalVinylHeadPoint(L.headH, sgn * 46, -15, 0.016 * S);
        const mustGeo = makeTaperedTube([m0, m1, m2, m3], [0.017 * S, 0.022 * S, 0.014 * S, 0.007 * S], 10, 7);
        const mustMesh = markNamedPart(makeMesh(`mustache_${tag}`, mustGeo, matHair));
        mustMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mustMesh);
        beardExtras.push({ mesh: mustMesh, partRole: 'beard' });
        mustGeo.dispose();
    }

    const chinCenter = evalVinylHeadPoint(L.headH, 0, -44, 0.014 * S);
    const chinBeardGeo = makeRoundedBox(0.115 * S, 0.068 * S, 0.062 * S, 0.024 * S, 2, 2.4, 0.85);
    const chinBeard = markNamedPart(makeMesh('beard_chin', chinBeardGeo, matHair));
    chinBeard.position.set(chinCenter[0], L.headH * 0.46 + chinCenter[1] - 0.008 * S, chinCenter[2]);
    trunk.headPivot.add(chinBeard);
    beardExtras.push({ mesh: chinBeard, partRole: 'beard' });
    chinBeardGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'broad_veteran',
        mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: beardExtras
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'flat_cap') {
        const capCrownGeo = makeLatheProfile([
            [0, 0], [L.headRx * 1.06, 0.006 * S], [L.headRx * 1.18, 0.048 * S],
            [L.headRx * 1.02, 0.096 * S], [L.headRx * 0.56, 0.114 * S], [0, 0.118 * S]
        ], 18, [1.0, 1.0, 1.08]);
        const capCrown = markNamedPart(makeMesh('flat_cap_crown', capCrownGeo, matCap));
        capCrown.position.set(0.006 * S, L.headH * 0.77, -0.010 * S);
        capCrown.rotation.set(-0.08, 0, -0.06);
        trunk.headPivot.add(capCrown);
        capCrownGeo.dispose();

        const brimGeo = makeCurvedPatch(L.headRx * 1.38, 0.115 * S, 0.015 * S, 1.8 / Math.max(0.1, L.headRx * 1.38), 0.25, { segX: 10, segY: 4, oval: 0.72 });
        const capBrim = makeMesh('flat_cap_brim', brimGeo, matLeather);
        capBrim.position.set(0.008 * S, L.headH * 0.785, L.headRz * 0.88);
        capBrim.rotation.set(Math.PI * 0.5 + 0.14, 0, -0.06);
        trunk.headPivot.add(capBrim);
        brimGeo.dispose();

        const capBtnGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.024 * S, 0.006 * S, 2, 2.5);
        const capBtn = makeMesh('flat_cap_button', capBtnGeo, matMetal, false);
        capBtn.position.set(0.013 * S, L.headH * 0.77 + 0.116 * S, -0.018 * S);
        trunk.headPivot.add(capBtn);
        capBtnGeo.dispose();
    } else if (headgearStyle === 'bandana') {
        const bandPts = [];
        for (let i = 0; i < 12; i++) {
            const az = (i / 12) * 360 - 180;
            const el = 26 - Math.cos((az * Math.PI) / 180) * 6;
            bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.016 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.024 * S, 24, 6, { closed: true, profile: 'ribbon', aspect: 0.45 });
        const bandMesh = markNamedPart(makeMesh('bandana_wrap', bandGeo, matTowel));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const knotBase = evalVinylHeadPoint(L.headH, 165, 22, 0.024 * S);
        const knotGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.030 * S, 0.010 * S, 2, 2.4);
        const knotMesh = makeMesh('bandana_knot', knotGeo, matTowel, false);
        knotMesh.position.set(knotBase[0], L.headH * 0.46 + knotBase[1], knotBase[2]);
        trunk.headPivot.add(knotMesh);
        knotGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tPts = [
                [knotBase[0], knotBase[1], knotBase[2]],
                [knotBase[0] + sgn * 0.042 * S, knotBase[1] - 0.045 * S, knotBase[2] - 0.032 * S],
                [knotBase[0] + sgn * 0.068 * S, knotBase[1] - 0.115 * S, knotBase[2] - 0.024 * S]
            ];
            const tailGeo = makeTaperedTube(tPts, [0.012 * S, 0.018 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.42 });
            const tailMesh = makeMesh(`bandana_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matTowel, false);
            tailMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(tailMesh);
            tailGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.062 * S,
            rJoint: 0.052 * S,
            rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.0,
            yEndFrac: 0.88,
            clearance: 0.016 * S,
            flareTop: 0.014 * S,
            flareBot: 0.018 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rolled_sleeve_${side}`, sleeveGeo, matShirt));
        sleeveGeo.dispose();

        const rollRingGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.78,
            yEndFrac: 0.98,
            clearance: 0.022 * S,
            flareTop: 0.008 * S,
            flareBot: 0.008 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_cuff_roll_${side}`, rollRingGeo, matApron, false));
        rollRingGeo.dispose();

        const wristBandGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.62,
            yEndFrac: 0.88,
            clearance: 0.012 * S,
            flareTop: 0.005 * S,
            flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_strap_${side}`, wristBandGeo, matLeather, false));
        wristBandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.072 * S,
            rJoint: 0.058 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather,
            sole: matSole,
            hardware: matMetal
        }, {
            leg,
            soleH: L.soleH,
            scale: S,
            hasToeCap: true,
            hasBuckle: true
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.06 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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