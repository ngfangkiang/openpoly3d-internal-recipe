// Asset: dwarf_merchant | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Dwarf Merchant (vinyl_chibi 1:1 biped_humanoid · braided beard, merchant pack & trade lantern)

export const meta = {
    id: 'dwarf_merchant',
    name: 'Dwarf Merchant',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.54, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'merchant_npc'],
    sceneTags: ['character', 'dwarf', 'merchant', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'guild_amber', options: ['guild_amber', 'copper_caravan', 'deep_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'merchant_cap', options: ['none', 'merchant_cap', 'miner_helm'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Guild Peddler', values: { colorway: 'guild_amber', accentColor: '', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'merchant_cap', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Broker', values: { colorway: 'copper_caravan', accentColor: '', buildWidth: 1.08, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Guildmaster', values: { colorway: 'guild_amber', accentColor: '#FF9E2C', buildWidth: 1.34, pauldronsTier: 3, headgearStyle: 'miner_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Caravan', values: { colorway: 'deep_forge', accentColor: '#FF9E2C', buildWidth: 1.22, pauldronsTier: 2, headgearStyle: 'miner_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bareheaded Trader', values: { colorway: 'copper_caravan', accentColor: '#00E5FF', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'none', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['merchant_wooden_cart', 'brass_trade_scales', 'guild_treasure_chest', 'dwarf_forge_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFeatherGeo, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['guild_amber', 'copper_caravan', 'deep_forge'], 'guild_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['none', 'merchant_cap', 'miner_helm'], 'merchant_cap');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        guild_amber: {
            coat: '#9E3B33', vest: '#5A3A22', leather: '#422817', brass: '#D4A24C', steel: '#525B68',
            skin: '#F3C3A3', beard: '#A64D24', fur: '#EDE2CC', wood: '#8E5E34', glow: '#FF9E2C', eye: '#3B7A57'
        },
        copper_caravan: {
            coat: '#346D58', vest: '#5E3D26', leather: '#3F2719', brass: '#DCA052', steel: '#5B636E',
            skin: '#F0BE9C', beard: '#7C3D22', fur: '#E6DBC5', wood: '#7D512C', glow: '#FFB74D', eye: '#2F6FD6'
        },
        deep_forge: {
            coat: '#2E3D52', vest: '#3B3230', leather: '#2B221E', brass: '#CFA24E', steel: '#6A7482',
            skin: '#EBC0A3', beard: '#3C3E47', fur: '#D6D0C4', wood: '#694425', glow: '#FF8C24', eye: '#D48A2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.guild_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.206 * S,
        torsoH: 0.47 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.26 * S,
        hipY: 0.59 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.20 * S,
        neckLocalY: 0.48 * S,
        shoulderLocalY: 0.39 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.20 * S,
        lowerArmLen: 0.19 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.275 * S,
        lowerLegLen: 0.275 * S,
        soleH: 0.048 * S,
        packW: (0.28 + pauldronsTier * 0.035) * S,
        packH: (0.30 + pauldronsTier * 0.03) * S,
        packD: (0.16 + pauldronsTier * 0.02) * S
    });

    const matSkin = makeMat('mat_dwarf_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_dwarf_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.46, metalness: 0.01 });
    const matCoat = makeMat('mat_dwarf_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_dwarf_vest', 'primary_surface', { color: pal.vest, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matLeather = makeMat('mat_dwarf_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matFur = makeMat('mat_dwarf_fur', 'cloth_accent', { color: pal.fur, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold' });
    const matBeard = makeMat('mat_dwarf_beard', 'primary_surface', { color: pal.beard, roughness: 0.48, metalness: 0.03, aoBottom: 0.72 });
    const matWood = makeMat('mat_dwarf_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_dwarf_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matSteel = makeMat('mat_dwarf_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matGlass = makeMat('mat_dwarf_glass', 'glass_clear', {
        color: '#BCE6FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternGlow = makeMat('mat_dwarf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGem = makeMat('mat_dwarf_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.20 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matGuildCrest = makeCanvasDecal('decal_guild_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B253';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#F5D487';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.moveTo(cx - r * 0.50, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.22);
        ctx.moveTo(cx - r * 0.32, cy + r * 0.52);
        ctx.lineTo(cx + r * 0.32, cy + r * 0.52);
        ctx.stroke();
        for (const sgn of [-1, 1]) {
            const px = cx + sgn * r * 0.44;
            ctx.beginPath();
            ctx.moveTo(px, cy - r * 0.22);
            ctx.lineTo(px - r * 0.14, cy + r * 0.16);
            ctx.lineTo(px + r * 0.14, cy + r * 0.16);
            ctx.closePath();
            ctx.stroke();
            ctx.fillStyle = '#E0B253';
            ctx.beginPath();
            ctx.arc(px, cy + r * 0.18, r * 0.16, 0, Math.PI);
            ctx.fill();
        }
        ctx.fillStyle = '#FFF2CC';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('GUILD', cx, cy + r * 0.78, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.guild_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dwarf_coat) matByName.mat_dwarf_coat.color.set(p.coat);
        if (matByName.mat_dwarf_vest) matByName.mat_dwarf_vest.color.set(p.vest);
        if (matByName.mat_dwarf_leather) matByName.mat_dwarf_leather.color.set(p.leather);
        if (matByName.mat_dwarf_brass) matByName.mat_dwarf_brass.color.set(p.brass);
        if (matByName.mat_dwarf_steel) matByName.mat_dwarf_steel.color.set(p.steel);
        if (matByName.mat_dwarf_beard) matByName.mat_dwarf_beard.color.set(p.beard);
        if (matByName.mat_dwarf_fur) matByName.mat_dwarf_fur.color.set(p.fur);
        if (matByName.mat_dwarf_wood) matByName.mat_dwarf_wood.color.set(p.wood);
        if (matByName.mat_dwarf_glow) {
            matByName.mat_dwarf_glow.color.set(g);
            setDayEmissive(matByName.mat_dwarf_glow, g, 0.30);
            setNightEmissive(matByName.mat_dwarf_glow, g, 1.45);
        }
        if (matByName.mat_dwarf_gem) {
            matByName.mat_dwarf_gem.color.set(g);
            setDayEmissive(matByName.mat_dwarf_gem, g, 0.22);
            setNightEmissive(matByName.mat_dwarf_gem, g, 1.20);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5, waistTuck: 0.04, hipFlare: 0.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.074 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.018 * S, openFrontDeg: 40, lapelFlare: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.15 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.074 * S, 0.026 * S, 0.012 * S, 2, 2.5), 0.12);
    const buckleMesh = markNamedPart(makeMesh('belt_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.016 * S, 0.008 * S, 2, 2.6);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.torsoW * 0.34, L.torsoH * 0.89, 0.01 * S],
        [L.torsoW * 0.36, 0.11 * S, 0.01 * S],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.048 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('merchant_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, yFrac] of [0.36, 0.56, 0.74].entries()) {
        const bPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * yFrac, 0, 0.003 * S);
        const btnGeo = makeLatheProfile([[0, -0.006 * S], [0.014 * S, -0.006 * S], [0.015 * S, 0.004 * S], [0, 0.008 * S]], 10);
        const btn = makeMesh(`vest_button_${idx + 1}`, btnGeo, matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(btn);
        btnGeo.dispose();
    }

    const coinPursePos = torsoSpec.evalOuterSurfaceAt(0.075 * S, 1.28, 0.026 * S);
    const coinPurseGeo = makeLatheProfile([
        [0, -0.068 * S], [0.034 * S, -0.064 * S], [0.056 * S, -0.034 * S],
        [0.052 * S, 0.012 * S], [0.026 * S, 0.036 * S], [0.036 * S, 0.054 * S], [0, 0.054 * S]
    ], 14);
    const coinPurse = markNamedPart(makeMesh('hip_coin_purse_l', coinPurseGeo, matLeather));
    coinPurse.position.set(coinPursePos[0], coinPursePos[1], coinPursePos[2]);
    coinPurse.rotation.z = 0.16;
    trunk.torsoPivot.add(coinPurse);
    coinPurseGeo.dispose();

    const purseTieGeo = makeTaperedTube([
        [coinPursePos[0] - 0.026 * S, coinPursePos[1] + 0.036 * S, coinPursePos[2]],
        [coinPursePos[0], coinPursePos[1] + 0.036 * S, coinPursePos[2] + 0.028 * S],
        [coinPursePos[0] + 0.026 * S, coinPursePos[1] + 0.036 * S, coinPursePos[2]],
        [coinPursePos[0], coinPursePos[1] + 0.036 * S, coinPursePos[2] - 0.028 * S]
    ], 0.007 * S, 12, 8, { closed: true });
    trunk.torsoPivot.add(makeMesh('hip_coin_purse_tie', purseTieGeo, matBrass, false));
    purseTieGeo.dispose();

    const scrollCasePos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -1.32, 0.028 * S);
    const scrollCaseGeo = makeLatheProfile([
        [0, -0.075 * S], [0.032 * S, -0.075 * S], [0.034 * S, -0.058 * S],
        [0.030 * S, -0.054 * S], [0.030 * S, 0.054 * S], [0.035 * S, 0.058 * S],
        [0.035 * S, 0.076 * S], [0, 0.076 * S]
    ], 12);
    const scrollCase = markNamedPart(makeMesh('hip_scroll_case_r', scrollCaseGeo, matWood));
    scrollCase.position.set(scrollCasePos[0], scrollCasePos[1], scrollCasePos[2]);
    scrollCase.rotation.set(0.28, 0, -0.22);
    trunk.torsoPivot.add(scrollCase);
    scrollCaseGeo.dispose();

    const rCollar = 0.118 * S;
    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar, trunk.toUpperTorsoY(L.torsoH - 0.01 * S) + Math.cos(a) * -0.012 * S, Math.cos(a) * (rCollar * 0.92)]);
    }
    const furCollarGeo = makeTaperedTube(collarPts, 0.034 * S, 20, 10, { closed: true });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('fur_neck_collar', furCollarGeo, matFur)));
    furCollarGeo.dispose();

    const rNeck = 0.062 * S;
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.04, 0.12 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${side}`, {
            radius: rEye, irisColor: pal.eye, pupilShape: 'round', highlightStyle: 'single',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -3, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.014 * S, 0.008 * S, 2, 2.5);
        const blushMesh = makeMesh(`cheek_blush_${side}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -13, normalOffset: -0.003 * S });
        blushGeo.dispose();

        const browP0 = evalVinylHeadPoint(L.headH, sgn * 10, 11, 0.004 * S);
        const browP1 = evalVinylHeadPoint(L.headH, sgn * 22, 13, 0.010 * S);
        const browP2 = evalVinylHeadPoint(L.headH, sgn * 34, 9, 0.004 * S);
        const browGeo = makeTaperedTube(
            [
                [browP0[0], browP0[1] + headCenterY, browP0[2]],
                [browP1[0], browP1[1] + headCenterY, browP1[2]],
                [browP2[0], browP2[1] + headCenterY, browP2[2]]
            ],
            [0.016 * S, 0.020 * S, 0.012 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }
        );
        trunk.headPivot.add(makeMesh(`dwarf_brow_${side}`, browGeo, matBeard));
        browGeo.dispose();
    }

    const beardGeo = makeLatheProfile([
        [0, -0.205 * S],
        [0.068 * S, -0.195 * S],
        [0.125 * S, -0.135 * S],
        [0.158 * S, -0.045 * S],
        [0.168 * S, 0.045 * S],
        [0.142 * S, 0.115 * S],
        [0, 0.125 * S]
    ], 16, [1.14, 1.0, 0.82]);
    const beardMainMesh = markNamedPart(makeMesh('dwarf_beard_main', beardGeo, matBeard));
    beardMainMesh.position.set(0, headCenterY - L.headH * 0.34, L.headRz * 0.50);
    trunk.headPivot.add(beardMainMesh);
    beardGeo.dispose();

    const mustacheMeshes = [];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const mPts = [
            [sgn * 0.006 * S, headCenterY - L.headH * 0.16, L.headRz * 0.98],
            [sgn * 0.072 * S, headCenterY - L.headH * 0.18, L.headRz * 1.02],
            [sgn * 0.138 * S, headCenterY - L.headH * 0.22, L.headRz * 0.88],
            [sgn * 0.172 * S, headCenterY - L.headH * 0.17, L.headRz * 0.72]
        ];
        const mGeo = makeTaperedTube(mPts, [0.024 * S, 0.032 * S, 0.024 * S, 0.012 * S], 12, 8);
        const mMesh = markNamedPart(makeMesh(`dwarf_mustache_${side}`, mGeo, matBeard));
        trunk.headPivot.add(mMesh);
        mustacheMeshes.push(mMesh);
        mGeo.dispose();

        const braidPivot = makeBonePivot(
            `braid_${side}_pivot`,
            trunk.headPivot,
            [sgn * 0.078 * S, headCenterY - L.headH * 0.62, L.headRz * 0.56],
            { role: 'beard_braid', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 26], z: [-18, 18] } }
        );
        const braidRig = makeSkinnedTube(
            `dwarf_braid_${side}`,
            [
                [0, 0.015 * S, 0],
                [sgn * 0.014 * S, -0.075 * S, 0.012 * S],
                [sgn * 0.008 * S, -0.155 * S, 0.016 * S]
            ],
            [0.036 * S, 0.030 * S, 0.016 * S],
            matBeard,
            { boneCount: 2, bonePrefix: `braid_${side}`, parent: braidPivot, tubularSeg: 12, radialSeg: 8 }
        );
        const rBead = 0.025 * S;
        const beadGeo = makeLatheProfile([
            [0, -0.018 * S], [rBead, -0.018 * S], [rBead * 1.12, 0], [rBead, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const beadMesh = makeMesh(`braid_bead_${side}`, beadGeo, matBrass, false);
        beadMesh.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.028 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(beadMesh);
        beadGeo.dispose();
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin },
        {
            headH: L.headH,
            noseStyle: roleProfile.noseStyle || 'broad_veteran',
            mouthStyle: roleProfile.mouthStyle || 'stoic_line',
            extraFeatureMeshes: [
                { mesh: beardMainMesh, partRole: 'beard' },
                { mesh: mustacheMeshes[0], partRole: 'beard' },
                { mesh: mustacheMeshes[1], partRole: 'beard' }
            ]
        }
    );

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, {
        hasAhoge: false,
        underHelmet: headgearStyle !== 'none'
    });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'merchant_cap') {
        const capOffset = makeOffsetGroup(trunk.headPivot, 'merchant_cap_offset', [-0.08, 0.04, 0.14], [0.018 * S, headCenterY + L.headH * 0.24, -0.01 * S]);
        const capCrownGeo = makeLatheProfile([
            [0, -0.02 * S],
            [L.headRx * 1.06, -0.01 * S],
            [L.headRx * 1.24, 0.055 * S],
            [L.headRx * 1.16, 0.135 * S],
            [L.headRx * 0.72, 0.185 * S],
            [0, 0.195 * S]
        ], 20, [1.0, 1.0, 1.04]);
        capOffset.add(markNamedPart(makeMesh('merchant_cap_crown', capCrownGeo, matCoat)));
        capCrownGeo.dispose();

        const brimPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            brimPts.push([Math.sin(a) * L.headRx * 1.08, 0.008 * S, Math.cos(a) * L.headRz * 1.12]);
        }
        const capBrimGeo = makeTaperedTube(brimPts, 0.032 * S, 24, 10, { closed: true });
        capOffset.add(markNamedPart(makeMesh('merchant_cap_fur_brim', capBrimGeo, matFur)));
        capBrimGeo.dispose();

        const broochGeo = makeLatheProfile([[0, -0.010 * S], [0.032 * S, -0.010 * S], [0.034 * S, 0.006 * S], [0, 0.014 * S]], 12);
        const brooch = makeMesh('cap_brass_brooch', broochGeo, matBrass, false);
        brooch.rotation.z = -Math.PI * 0.44;
        brooch.position.set(L.headRx * 1.09, 0.042 * S, 0.045 * S);
        capOffset.add(brooch);
        broochGeo.dispose();

        const plumeGeo = makeFeatherGeo(0.22 * S, 0.062 * S, 0.014 * S, { droop: 0.045 * S, side: 'l', style: 'plume_phoenix' });
        const plumeMesh = markNamedPart(makeMesh('cap_feather_plume', plumeGeo, matFur));
        plumeMesh.position.set(L.headRx * 1.06, 0.048 * S, 0.038 * S);
        plumeMesh.rotation.set(-1.12, 0.36, -0.32);
        capOffset.add(plumeMesh);
        plumeGeo.dispose();
    } else if (headgearStyle === 'miner_helm') {
        const helmCfg = {
            style: 'hard_hat', expand: 1.09, crownExpand: 1.12, brimWidth: 0.038 * S, crownRidge: 0.024 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('dwarf_miner_helm', helmGeo, matBrass));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const lampHost = makeGroup('helm_lamp_group');
        lampHost.position.set(0, headCenterY + L.headH * 0.25, L.headRz * 1.04);
        trunk.headPivot.add(lampHost);

        const lampHousingGeo = makeLatheProfile([
            [0, -0.036 * S], [0.038 * S, -0.036 * S], [0.048 * S, 0.010 * S], [0.052 * S, 0.034 * S], [0, 0.034 * S]
        ], 14);
        const lampHousing = markNamedPart(makeMesh('helm_lamp_housing', lampHousingGeo, matSteel));
        lampHousing.rotation.x = Math.PI * 0.5;
        lampHost.add(lampHousing);
        lampHousingGeo.dispose();

        const lampGlowGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.002 * S], [0.032 * S, 0.018 * S], [0, 0.022 * S]], 12);
        const lampGlow = makeMesh('helm_lamp_core', lampGlowGeo, matLanternGlow, false);
        lampGlow.rotation.x = Math.PI * 0.5;
        lampGlow.position.set(0, 0, 0.022 * S);
        lampHost.add(lampGlow);
        lampGlowGeo.dispose();

        const lampLensGeo = makeLatheProfile([[0, 0], [0.044 * S, 0.004 * S], [0.036 * S, 0.024 * S], [0, 0.028 * S]], 12);
        const lampLens = makeMesh('helm_lamp_lens', lampLensGeo, matGlass, false);
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(0, 0, 0.026 * S);
        lampHost.add(lampLens);
        lampLensGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`bracer_${side}`, bracerGeo, matLeather)));
        bracerGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.14, yEndFrac: 0.28, clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_trim_${side}`, cuffTrimGeo, matBrass, false));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] } }
            );
            const pW = 0.135 * S * (0.85 + pauldronsTier * 0.10);
            const pH = 0.14 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, pauldronsTier >= 3 ? matBrass : matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.44);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.72, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.4);
                const trimMesh = makeMesh(`pauldron_fur_${side}`, trimGeo, matFur, false);
                trimMesh.position.set(sgn * (pW * 0.24), 0.044 * S, 0);
                trimMesh.rotation.z = -sgn * 0.32;
                pPivot.add(trimMesh);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matVest, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.074 * S, rJoint: 0.062 * S, rEnd: 0.054 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 34], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSteel, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    const packHost = makeGroup('merchant_pack_group');
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packCenterZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.012 * S);
    packHost.position.set(0, packCenterY, packCenterZ);
    trunk.upperTorsoHost.add(packHost);

    const packBodyGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.028 * S, 2, 2.35, 0.96);
    const packBody = markNamedPart(makeMesh('merchant_pack_body', packBodyGeo, matLeather));
    packHost.add(packBody);
    packBodyGeo.dispose();

    const packFlapGeo = makeRoundedBox(L.packW * 1.03, L.packH * 0.44, L.packD * 0.34, 0.018 * S, 2, 2.4);
    const packFlap = markNamedPart(makeMesh('merchant_pack_flap', packFlapGeo, matVest));
    packFlap.position.set(0, L.packH * 0.24, -L.packD * 0.42);
    packHost.add(packFlap);
    packFlapGeo.dispose();

    mountSurfaceDecal('pack_guild_crest_decal', packFlap, matGuildCrest, [L.packW * 0.44, L.packW * 0.44], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: packHost
    });

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const framePost = makeStrutBetween(
            `pack_frame_${side}`,
            [sgn * L.packW * 0.44, -L.packH * 0.48, L.packD * 0.36],
            [sgn * L.packW * 0.44, L.packH * 0.54, L.packD * 0.36],
            0.015 * S, matWood, { embed: 0.012 * S, parent: packHost }
        );
        framePost.castShadow = true;

        makeStrutBetween(
            `pack_shoulder_strap_${side}`,
            [sgn * L.packW * 0.36, L.packH * 0.34, L.packD * 0.40],
            [sgn * L.torsoW * 0.38, L.packH * 0.36, L.packD * 0.5 + L.torsoD * 0.36],
            0.018 * S, matLeather, { embed: 0.02 * S, parent: packHost }
        );

        const claspGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4);
        const clasp = makeMesh(`pack_clasp_${side}`, claspGeo, matBrass, false);
        clasp.position.set(sgn * L.packW * 0.28, L.packH * 0.04, -L.packD * 0.56);
        packHost.add(clasp);
        claspGeo.dispose();
    }

    const bedrollGeo = makeLatheProfile([
        [0, -L.packW * 0.54], [0.056 * S, -L.packW * 0.54], [0.062 * S, -L.packW * 0.44],
        [0.062 * S, L.packW * 0.44], [0.056 * S, L.packW * 0.54], [0, L.packW * 0.54]
    ], 14);
    const bedroll = markNamedPart(makeMesh('pack_bedroll', bedrollGeo, matFur));
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, L.packH * 0.52, -0.008 * S);
    packHost.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cinchGeo = makeLatheProfile([
            [0, -0.014 * S], [0.068 * S, -0.014 * S], [0.068 * S, 0.014 * S], [0, 0.014 * S]
        ], 12);
        const cinch = makeMesh(`pack_bedroll_strap_${sgn > 0 ? 'l' : 'r'}`, cinchGeo, matLeather, false);
        cinch.rotation.z = Math.PI * 0.5;
        cinch.position.set(sgn * L.packW * 0.28, L.packH * 0.52, -0.008 * S);
        packHost.add(cinch);
        cinchGeo.dispose();
    }

    const rLantern = 0.042 * S;
    const lanternGroup = makeGroup('pack_trade_lantern');
    lanternGroup.position.set(-L.packW * 0.62, L.packH * 0.02, -L.packD * 0.06);
    packHost.add(lanternGroup);

    makeStrutBetween(
        'lantern_arm_bracket',
        [L.packW * 0.16, 0.095 * S, 0],
        [0, 0.095 * S, 0],
        0.012 * S, matSteel, { embed: 0.016 * S, parent: lanternGroup }
    );

    const lanternCapGeo = makeLatheProfile([
        [0, 0.055 * S], [rLantern * 1.15, 0.055 * S], [rLantern * 0.72, 0.088 * S], [0.014 * S, 0.102 * S], [0, 0.102 * S]
    ], 12);
    lanternGroup.add(markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matBrass)));
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
        [0, -0.068 * S], [rLantern * 1.08, -0.068 * S], [rLantern * 1.18, -0.046 * S], [0, -0.046 * S]
    ], 12);
    lanternGroup.add(makeMesh('lantern_base', lanternBaseGeo, matBrass));
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
        [0, -0.046 * S], [rLantern * 0.94, -0.046 * S], [rLantern * 1.02, 0.005 * S], [rLantern * 0.92, 0.055 * S], [0, 0.055 * S]
    ], 12);
    lanternGroup.add(makeMesh('lantern_glass', lanternGlassGeo, matGlass, false));
    lanternGlassGeo.dispose();

    const lanternCoreGeo = makeLatheProfile([
        [0, -0.032 * S], [rLantern * 0.44, -0.020 * S], [rLantern * 0.36, 0.018 * S], [0, 0.038 * S]
    ], 10);
    lanternGroup.add(markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matLanternGlow, false)));
    lanternCoreGeo.dispose();

    const sideScrollGeo = makeLatheProfile([
        [0, -0.105 * S], [0.026 * S, -0.105 * S], [0.028 * S, 0.105 * S], [0, 0.105 * S]
    ], 10);
    const sideScroll = makeMesh('pack_side_scroll', sideScrollGeo, matFur);
    sideScroll.position.set(L.packW * 0.56, L.packH * 0.06, -0.01 * S);
    sideScroll.rotation.z = -0.14;
    packHost.add(sideScroll);
    sideScrollGeo.dispose();

    if (pauldronsTier >= 3) {
        const boxW = L.packW * 0.86;
        const boxH = 0.115 * S;
        const boxD = L.packD * 0.86;
        const strongboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.016 * S, 2, 2.4), 0.10);
        const strongbox = markNamedPart(makeMesh('pack_guild_strongbox', strongboxGeo, matWood));
        strongbox.position.set(0, -L.packH * 0.58, -0.01 * S);
        packHost.add(strongbox);
        strongboxGeo.dispose();

        const lockGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.018 * S, 0.006 * S, 2, 2.5);
        const lockMesh = makeMesh('pack_strongbox_lock', lockGeo, matBrass, false);
        lockMesh.position.set(0, -L.packH * 0.58, -(boxD * 0.5 + 0.012 * S));
        packHost.add(lockMesh);
        lockGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.12 * S, 0.04 * S, 0.06 * S], [0, 0.4, 0], {
        accepts: ['pickup', 'tome', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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