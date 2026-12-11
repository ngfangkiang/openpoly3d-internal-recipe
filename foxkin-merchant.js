// Asset: foxkin_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Foxkin Merchant with articulated ears, skinned plush tail, layered waistcoat, bandolier & caravan trade gear.
export const meta = {
    id: 'foxkin_merchant',
    name: 'Foxkin Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'foxkin', 'merchant', 'beastkin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'russet_caravan', options: ['russet_caravan', 'snow_kitsune', 'dusk_bazaar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'merchant_beret', options: ['merchant_beret', 'brass_goggles', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Russet Caravan', values: { colorway: 'russet_caravan', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'merchant_beret', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nimble Peddler', values: { colorway: 'russet_caravan', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Guild Master', values: { colorway: 'dusk_bazaar', accentColor: '#FFB300', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'merchant_beret', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Bazaar', values: { colorway: 'dusk_bazaar', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'brass_goggles', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Snow Kitsune', values: { colorway: 'snow_kitsune', accentColor: '#FF5A7E', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'brass_goggles', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['merchant_scale_staff', 'caravan_coin_chest', 'bazaar_spice_stall', 'kitsune_lantern_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeBeveledExtrude,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['russet_caravan', 'snow_kitsune', 'dusk_bazaar'], 'russet_caravan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['merchant_beret', 'brass_goggles', 'none'], 'merchant_beret');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        russet_caravan: {
            fur: '#D66D36', cream: '#FFF2DC', vest: '#246B64', shirt: '#F5E8D3',
            leather: '#5A3A22', brass: '#D4A24C', wood: '#8B5A2B', hair: '#3B2820',
            earTip: '#2D2322', gem: '#FF9E2C', beret: '#9E323C'
        },
        snow_kitsune: {
            fur: '#EAE4DC', cream: '#FFFFFF', vest: '#A82E3E', shirt: '#F8F2E8',
            leather: '#3E323F', brass: '#E2B857', wood: '#734B32', hair: '#4B5263',
            earTip: '#3B3F4A', gem: '#00E5FF', beret: '#2B3A67'
        },
        dusk_bazaar: {
            fur: '#B85A34', cream: '#F5DFC2', vest: '#2D3B6E', shirt: '#EFE2CC',
            leather: '#3A281E', brass: '#D9A441', wood: '#6B4426', hair: '#262A34',
            earTip: '#23252E', gem: '#00E5FF', beret: '#6D2E5B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.russet_caravan;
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
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        tailLen: 0.58 * S
    });

    const matFur = makeMat('mat_fox_fur', 'organic_skin', { color: pal.fur, roughness: 0.56, metalness: 0.02, aoBottom: 0.74 });
    const matCream = makeMat('mat_fox_cream', 'organic_skin', { color: pal.cream, roughness: 0.54, metalness: 0.02, aoBottom: 0.78 });
    const matEarTip = makeMat('mat_fox_eartip', 'organic_skin', { color: pal.earTip, roughness: 0.52, metalness: 0.02 });
    const matVest = makeMat('mat_merch_vest', 'cloth_accent', { color: pal.vest, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBeret = makeMat('mat_merch_beret', 'cloth_accent', { color: pal.beret, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShirt = makeMat('mat_merch_shirt', 'primary_surface', { color: pal.shirt, roughness: 0.84, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_merch_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matWood = makeMat('mat_merch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_merch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_fox_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_fox_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matGlass = makeMat('mat_merch_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGem = makeMat('mat_merch_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGuildDecal = makeCanvasDecal('mat_guild_emblem', (ctx, w, h) => {
        ctx.fillStyle = '#3A281E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.68, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.lineTo(w * 0.32, h * 0.50);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3A281E';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.48 });

    const matLedgerDecal = makeCanvasDecal('mat_ledger_cover', (ctx, w, h) => {
        ctx.fillStyle = '#5A3A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx.fillStyle = '#FFF2DC';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD', w * 0.5, h * 0.42, w * 0.70);
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('LEDGER', w * 0.5, h * 0.64, w * 0.70);
    }, { size: 256, roughness: 0.62, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.russet_caravan;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_fox_fur) matByName.mat_fox_fur.color.set(p.fur);
        if (matByName.mat_fox_cream) matByName.mat_fox_cream.color.set(p.cream);
        if (matByName.mat_fox_eartip) matByName.mat_fox_eartip.color.set(p.earTip);
        if (matByName.mat_merch_vest) matByName.mat_merch_vest.color.set(p.vest);
        if (matByName.mat_merch_beret) matByName.mat_merch_beret.color.set(p.beret);
        if (matByName.mat_merch_shirt) matByName.mat_merch_shirt.color.set(p.shirt);
        if (matByName.mat_merch_leather) matByName.mat_merch_leather.color.set(p.leather);
        if (matByName.mat_merch_wood) matByName.mat_merch_wood.color.set(p.wood);
        if (matByName.mat_merch_brass) matByName.mat_merch_brass.color.set(p.brass);
        if (matByName.mat_fox_hair) matByName.mat_fox_hair.color.set(p.hair);
        if (matByName.mat_merch_gem) {
            matByName.mat_merch_gem.color.set(g);
            setDayEmissive(matByName.mat_merch_gem, g, 0.28);
            setNightEmissive(matByName.mat_merch_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matShirt));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 38, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_waistcoat', vestGeo, matVest)));
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('merchant_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.036 * S, 0.008 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const buckleMesh = makeMesh('guild_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    mountSurfaceDecal('guild_buckle_decal', buckleMesh, matGuildDecal, [0.054 * S, 0.054 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    buckleGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const by = (0.19 + i * 0.075) * S;
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.34, 0.003 * S);
            const btnGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.4);
            const btn = makeMesh(`vest_button_${sgn > 0 ? 'l' : 'r'}_${i}`, btnGeo, matBrass, false);
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(btn);
            btnGeo.dispose();
        }
    }

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.42, 0.10 * S, 0.03 * S],
        { inBackMountSpace: false, clearance: 0.036 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const vialOffsets = [
        { y: 0.30 * S, ang: 0.24, name: 'spice_vial_a' },
        { y: 0.22 * S, ang: -0.06, name: 'spice_vial_b' }
    ];
    for (const v of vialOffsets) {
        const vp = torsoSpec.evalOuterSurfaceAt(v.y, v.ang, 0.018 * S);
        const vGroup = makeGroup(v.name);
        vGroup.position.set(vp[0], vp[1], vp[2]);
        vGroup.rotation.set(0.12, v.ang, -0.35);
        const bodyGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0.002 * S], [0.014 * S, 0.034 * S], [0.008 * S, 0.044 * S], [0.009 * S, 0.052 * S], [0, 0.052 * S]
        ], 10);
        vGroup.add(makeMesh(`${v.name}_body`, bodyGeo, matGem, false));
        const capGeo = makeLatheProfile([
            [0, 0.046 * S], [0.011 * S, 0.046 * S], [0.011 * S, 0.058 * S], [0, 0.058 * S]
        ], 10);
        vGroup.add(makeMesh(`${v.name}_cap`, capGeo, matBrass, false));
        trunk.torsoPivot.add(vGroup);
        bodyGeo.dispose();
        capGeo.dispose();
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.46, 0.022 * S);
    const pouchGroup = markNamedPart(makeGroup('hip_coin_pouch'));
    pouchGroup.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchGroup.rotation.set(0.08, 0.22, -0.18);
    const pouchGeo = makeLatheProfile([
        [0, -0.055 * S], [0.038 * S, -0.050 * S], [0.052 * S, -0.020 * S],
        [0.044 * S, 0.018 * S], [0.024 * S, 0.032 * S], [0.032 * S, 0.048 * S], [0, 0.044 * S]
    ], 14);
    pouchGroup.add(makeMesh('coin_pouch_bag', pouchGeo, matLeather));
    const cordGeo = makeLatheProfile([
        [0, 0.024 * S], [0.029 * S, 0.024 * S], [0.029 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    pouchGroup.add(makeMesh('coin_pouch_cord', cordGeo, matBrass, false));
    for (let c = 0; c < 3; c++) {
        const coinGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.005 * S], [0, 0.005 * S]], 10);
        const coin = makeMesh(`pouch_coin_${c}`, coinGeo, matBrass, false);
        coin.position.set((c - 1) * 0.011 * S, 0.045 * S + (c % 2) * 0.005 * S, (c - 1) * 0.004 * S);
        coin.rotation.set(0.35 * c, 0.5 * c, 0.4);
        pouchGroup.add(coin);
        coinGeo.dispose();
    }
    trunk.hipsPivot.add(pouchGroup);
    pouchGeo.dispose();
    cordGeo.dispose();

    const ledgerPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.46, 0.022 * S);
    const ledgerGroup = makeGroup('hip_trade_ledger');
    ledgerGroup.position.set(ledgerPos[0], ledgerPos[1], ledgerPos[2]);
    ledgerGroup.rotation.set(0.05, -Math.PI * 0.46, 0.16);
    const ledgerGeo = makeRoundedBox(0.095 * S, 0.125 * S, 0.034 * S, 0.007 * S, 2, 2.4);
    const ledgerMesh = makeMesh('trade_ledger_book', ledgerGeo, matWood);
    ledgerGroup.add(ledgerMesh);
    mountSurfaceDecal('ledger_cover_decal', ledgerMesh, matLedgerDecal, [0.072 * S, 0.096 * S], {
        face: '+z', surfaceOffset: 0.0045
    });
    const claspGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.040 * S, 0.004 * S, 2, 2.4);
    const claspMesh = makeMesh('ledger_clasp', claspGeo, matBrass, false);
    claspMesh.position.set(0.040 * S, 0, 0);
    ledgerGroup.add(claspMesh);
    trunk.hipsPivot.add(ledgerGroup);
    ledgerGeo.dispose();
    claspGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matCream);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.078 * S, 0], [0.082 * S, 0.018 * S], [0.074 * S, 0.044 * S], [0.064 * S, 0.044 * S], [0, 0.038 * S]
    ], 16);
    const collarMesh = makeMesh('shirt_neck_collar', collarGeo, matShirt);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const headCenterY = L.headH * 0.46;
    for (const sgn of [-1, 1]) {
        const cheekBase = evalVinylHeadPoint(L.headH, sgn * 62, -16, -0.012 * S);
        const cheekPts = [
            [cheekBase[0], cheekBase[1] + headCenterY, cheekBase[2]],
            [cheekBase[0] + sgn * 0.042 * S, cheekBase[1] + headCenterY - 0.012 * S, cheekBase[2] + 0.012 * S],
            [cheekBase[0] + sgn * 0.074 * S, cheekBase[1] + headCenterY - 0.002 * S, cheekBase[2] - 0.004 * S]
        ];
        const cheekGeo = makeTaperedTube(cheekPts, [0.038 * S, 0.030 * S, 0.007 * S], 10, 8, {
            profile: 'blade_lock', aspect: 0.72, normalHint: [0, 0, 1]
        });
        trunk.headPivot.add(makeMesh(`fox_cheek_fluff_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matCream));
        cheekGeo.dispose();
    }

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'slit',
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.fur, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.003 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matEarTip, lip: matEarTip }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'cat_omega'
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 48, 52, -0.016 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, trunk.headPivot, [earAnchor[0], earAnchor[1] + headCenterY, earAnchor[2]], {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-20, 20] }
        });
        const earOff = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0.08, sgn * 0.24, -sgn * 0.34] });
        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0.006 * S], [0.052 * S, 0.068 * S], [0.036 * S, 0.140 * S],
            [0.016 * S, 0.195 * S], [0, 0.220 * S]
        ], 12, [1.0, 1.0, 0.56]);
        earOff.add(markNamedPart(makeMesh(`fox_ear_outer_${side}`, earOuterGeo, matFur)));
        earOuterGeo.dispose();

        const earTipGeo = makeLatheProfile([
            [0, 0.145 * S], [0.035 * S, 0.145 * S], [0.018 * S, 0.198 * S], [0, 0.226 * S]
        ], 12, [1.04, 1.0, 0.60]);
        earOff.add(makeMesh(`fox_ear_tip_${side}`, earTipGeo, matEarTip));
        earTipGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.018 * S], [0.034 * S, 0.022 * S], [0.030 * S, 0.082 * S], [0.014 * S, 0.135 * S], [0, 0.150 * S]
        ], 10, [0.92, 1.0, 0.38]);
        const earInner = makeMesh(`fox_ear_inner_${side}`, earInnerGeo, matCream, false);
        earInner.position.set(0, 0, 0.016 * S);
        earOff.add(earInner);
        earInnerGeo.dispose();

        if (side === 'l') {
            const cuffGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
            const cuffMesh = makeMesh('ear_brass_ring_l', cuffGeo, matBrass, false);
            cuffMesh.position.set(0.044 * S, 0.072 * S, 0.004 * S);
            cuffMesh.rotation.set(0.2, 0.4, 0.1);
            earOff.add(cuffMesh);
            cuffGeo.dispose();
        }
    }

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'none',
        underHelmet: headgearStyle === 'merchant_beret'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'merchant_beret') {
        const beretGroup = markNamedPart(makeGroup('merchant_beret_group'));
        beretGroup.position.set(-0.018 * S, headCenterY + L.headH * 0.45, -0.012 * S);
        beretGroup.rotation.set(-0.10, 0.08, 0.18);
        const beretGeo = makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.145 * S, 0.020 * S], [0.185 * S, 0.058 * S],
            [0.160 * S, 0.098 * S], [0.075 * S, 0.118 * S], [0, 0.122 * S]
        ], 20, [1.04, 1.0, 1.02]);
        beretGroup.add(makeMesh('merchant_beret_crown', beretGeo, matBeret));
        beretGeo.dispose();

        const brimGeo = makeLatheProfile([
            [0, -0.006 * S], [0.142 * S, -0.006 * S], [0.146 * S, 0.018 * S], [0, 0.018 * S]
        ], 18);
        beretGroup.add(makeMesh('merchant_beret_band', brimGeo, matLeather));
        brimGeo.dispose();

        const pinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0, 0.012 * S]], 12);
        const pinMesh = makeMesh('beret_brass_pin', pinGeo, matBrass, false);
        pinMesh.rotation.x = Math.PI * 0.5;
        pinMesh.position.set(0.082 * S, 0.036 * S, 0.132 * S);
        beretGroup.add(pinMesh);
        pinGeo.dispose();

        const plumePts = [
            [0.088 * S, 0.040 * S, 0.128 * S],
            [0.142 * S, 0.112 * S, 0.095 * S],
            [0.175 * S, 0.175 * S, 0.032 * S],
            [0.162 * S, 0.215 * S, -0.042 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [0.008 * S, 0.026 * S, 0.022 * S, 0.004 * S], 12, 8, {
            profile: 'blade_lock', aspect: 0.42, normalHint: [0, 0, 1]
        });
        beretGroup.add(makeMesh('beret_plume', plumeGeo, matCream));
        plumeGeo.dispose();
        trunk.headPivot.add(beretGroup);
    } else if (headgearStyle === 'brass_goggles') {
        const gogGroup = markNamedPart(makeGroup('brass_goggles_group'));
        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.014 * S);
            strapPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 24, 8, { profile: 'strap', aspect: 1.6, closed: true });
        gogGroup.add(makeMesh('goggles_strap', strapGeo, matLeather));
        strapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const lPt = evalVinylHeadPoint(L.headH, sgn * 19, 25, 0.022 * S);
            const rLens = (sgn < 0 ? 0.044 : 0.038) * S;
            const rimGeo = makeLatheProfile([
                [0, 0], [rLens + 0.009 * S, 0], [rLens + 0.009 * S, 0.026 * S],
                [rLens, 0.026 * S], [rLens, 0.008 * S], [0, 0.008 * S]
            ], 16);
            const rimMesh = makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matBrass);
            rimMesh.position.set(lPt[0], lPt[1] + headCenterY, lPt[2]);
            rimMesh.rotation.set(Math.PI * 0.5 - 0.36, sgn * 0.28, 0);
            gogGroup.add(rimMesh);
            rimGeo.dispose();

            const glassGeo = makeLatheProfile([[0, 0.010 * S], [rLens * 0.96, 0.010 * S], [rLens * 0.96, 0.018 * S], [0, 0.022 * S]], 14);
            const glassMesh = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, glassGeo, matGlass, false);
            glassMesh.position.copy(rimMesh.position);
            glassMesh.rotation.copy(rimMesh.rotation);
            gogGroup.add(glassMesh);
            glassGeo.dispose();
        }
        trunk.headPivot.add(gogGroup);
    }

    const tailPivot = makeBonePivot('tail_pivot', trunk.hipsPivot, [0, 0.04 * S, -(hipSlice.rz + 0.006 * S)], {
        role: 'tail_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 35], y: [-45, 45], z: [-25, 25] }
    });
    const tailPts = [
        [0, 0, 0.025 * S],
        [0, -0.02 * S, -0.14 * S],
        [0.02 * S, 0.03 * S, -0.30 * S],
        [0.03 * S, 0.14 * S, -0.44 * S],
        [0.02 * S, 0.25 * S, -0.52 * S]
    ];
    const tailRadii = [0.044 * S, 0.078 * S, 0.098 * S, 0.082 * S, 0.036 * S];
    const tailRig = makeSkinnedTube('fox_tail', tailPts, tailRadii, matFur, {
        boneCount: 4, bonePrefix: 'tail', parent: tailPivot, pinRoot: true, tubularSeg: 20, radialSeg: 14
    });
    for (let i = 0; i < tailRig.bones.length; i++) {
        registerJoint(tailRig.bones[i], {
            role: 'tail_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-18, 28], y: [-35, 35], z: [-20, 20] }
        });
    }
    const tipGeo = makeLatheProfile([
        [0, -0.015 * S], [0.044 * S, 0.010 * S], [0.052 * S, 0.055 * S], [0.028 * S, 0.110 * S], [0, 0.140 * S]
    ], 12);
    const tipMesh = makeMesh('fox_tail_tip', tipGeo, matCream);
    tipMesh.position.set(tailRig.tipLocalPos[0], tailRig.tipLocalPos[1], tailRig.tipLocalPos[2]);
    tipMesh.rotation.set(-0.62, 0, 0);
    tailRig.tipBone.add(tipMesh);
    tipGeo.dispose();

    const packGroup = markNamedPart(makeGroup('caravan_back_gear'));
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.50 + 0.015 * S));
    const mapRollW = (pauldronsTier >= 3 ? 0.30 : 0.23) * S;
    const mapRollGeo = makeLatheProfile([
        [0, -mapRollW * 0.5], [0.038 * S, -mapRollW * 0.5], [0.040 * S, mapRollW * 0.5], [0, mapRollW * 0.5]
    ], 14);
    const mapRoll = makeMesh('trade_map_roll', mapRollGeo, matShirt);
    mapRoll.rotation.z = Math.PI * 0.5;
    mapRoll.position.set(0, 0.12 * S, -0.042 * S);
    packGroup.add(mapRoll);
    mapRollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const ringGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0, 0.018 * S]], 12);
        const ring = makeMesh(`map_strap_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matLeather, false);
        ring.rotation.z = Math.PI * 0.5;
        ring.position.set(sgn * mapRollW * 0.28, 0.12 * S, -0.042 * S);
        packGroup.add(ring);
        ringGeo.dispose();
    }

    if (pauldronsTier >= 2) {
        const packW = (pauldronsTier >= 3 ? 0.26 : 0.21) * S;
        const packH = (pauldronsTier >= 3 ? 0.24 : 0.19) * S;
        const packD = (pauldronsTier >= 3 ? 0.13 : 0.10) * S;
        const packBodyGeo = makeRoundedBox(packW, packH, packD, 0.026 * S, 2, 2.4);
        const packBody = makeMesh('merchant_pack_body', packBodyGeo, matLeather);
        packBody.position.set(0, -0.01 * S, -packD * 0.44);
        packGroup.add(packBody);
        packBodyGeo.dispose();

        const flapGeo = makeRoundedBox(packW * 0.96, 0.055 * S, packD * 0.96, 0.016 * S, 2, 2.4);
        const flap = makeMesh('merchant_pack_flap', flapGeo, matVest);
        flap.position.set(0, packH * 0.36, -packD * 0.46);
        packGroup.add(flap);
        flapGeo.dispose();

        const latchGeo = makeRoundedBox(0.036 * S, 0.040 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const latch = makeMesh('merchant_pack_latch', latchGeo, matBrass, false);
        latch.position.set(0, packH * 0.18, -packD * 0.94);
        packGroup.add(latch);
        latchGeo.dispose();

        const lanternGroup = makeGroup('caravan_lantern');
        lanternGroup.position.set(packW * 0.54, -0.02 * S, -packD * 0.58);
        const lCapGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.026 * S, 0.018 * S], [0.012 * S, 0.032 * S], [0, 0.036 * S]
        ], 10);
        const lCap = makeMesh('lantern_cap', lCapGeo, matBrass, false);
        lCap.position.y = 0.040 * S;
        lanternGroup.add(lCap);
        const lBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const lBase = makeMesh('lantern_base', lBaseGeo, matBrass, false);
        lBase.position.y = -0.044 * S;
        lanternGroup.add(lBase);
        const lCoreGeo = makeLatheProfile([[0, -0.028 * S], [0.020 * S, -0.026 * S], [0.022 * S, 0.034 * S], [0, 0.038 * S]], 10);
        lanternGroup.add(makeMesh('lantern_core', lCoreGeo, matGem, false));
        const hookMesh = makeStrutBetween('lantern_hook', [-0.032 * S, 0.068 * S, 0.012 * S], [0, 0.072 * S, 0], 0.005 * S, matBrass, { embed: 0.008 * S, parent: lanternGroup });
        if (hookMesh) hookMesh.castShadow = false;
        packGroup.add(lanternGroup);
        lCapGeo.dispose();
        lBaseGeo.dispose();
        lCoreGeo.dispose();
    }

    if (pauldronsTier >= 3) {
        const chestBoxGeo = makeRoundedBox(0.18 * S, 0.075 * S, 0.09 * S, 0.014 * S, 2, 2.4);
        const chestBox = makeMesh('guild_coin_box', chestBoxGeo, matWood);
        chestBox.position.set(0, -0.155 * S, -0.062 * S);
        packGroup.add(chestBox);
        chestBoxGeo.dispose();

        const bandGeo = makeRoundedBox(0.186 * S, 0.018 * S, 0.096 * S, 0.004 * S, 2, 2.4);
        const band = makeMesh('guild_coin_box_band', bandGeo, matBrass, false);
        band.position.set(0, -0.155 * S, -0.062 * S);
        packGroup.add(band);
        bandGeo.dispose();
    }
    trunk.upperTorsoHost.add(packGroup);

    const limitsScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matShirt, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`merchant_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const trimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.18, yEndFrac: 0.34, clearance: 0.020 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_brass_trim_${side}`, trimGeo, matBrass, false));
        trimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = makeBonePivot(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.6 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.135 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matBrass : matLeather);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.005 * S, 2, 2.4);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, pauldronsTier >= 3 ? matGem : matBrass, false);
            rivet.position.set(sgn * (pW * 0.42), 0.044 * S, 0.032 * S);
            pPivot.add(rivet);
            rivetGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper };
        if (upperSpec.limitsDeg && upperSpec.limitsDeg.x) {
            upperSpec.limitsDeg = {
                ...upperSpec.limitsDeg,
                x: [Math.round(upperSpec.limitsDeg.x[0] * limitsScale), Math.round(upperSpec.limitsDeg.x[1] * limitsScale)]
            };
        }
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matHair, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasBuckle: true });
    }

    buildHumanoidScarf(torsoSpec, trunk, matBeret, { scale: S, side: 'r', tasselMat: matBrass });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0], pouchPos[1], pouchPos[2] + 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_foxkin_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}