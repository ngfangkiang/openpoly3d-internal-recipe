// Asset: ceramic_piggy_bank_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-ceramic piggy bank Web3D icon with recessed brass coin slot,
// animated gold coin burst, curly ceramic tail, and optional showcase plinth.

export const meta = {
    id: 'ceramic_piggy_bank_icon',
    name: 'Ceramic Piggy Bank Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'savings_prop'],
    sceneTags: ['ui', 'icon', 'fintech', 'savings', 'piggy_bank', 'ceramic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'blush_porcelain', options: ['blush_porcelain', 'mint_celadon', 'royal_cobalt', 'cream_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasCoinBurst: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blush Porcelain Hero', values: { colorway: 'blush_porcelain', accentColor: '', bellyPlumpness: 1.0, hasPedestal: true, hasCoinBurst: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Celadon Desk Mini', values: { colorway: 'mint_celadon', accentColor: '', bellyPlumpness: 0.85, hasPedestal: false, hasCoinBurst: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Cream Gold Vault Edition', values: { colorway: 'cream_gold', accentColor: '', bellyPlumpness: 1.18, hasPedestal: true, hasCoinBurst: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Cobalt Night Telemetry', values: { colorway: 'royal_cobalt', accentColor: '#00E5FF', bellyPlumpness: 1.05, hasPedestal: true, hasCoinBurst: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Coin Standalone', values: { colorway: 'blush_porcelain', accentColor: '#FF9E2C', bellyPlumpness: 1.10, hasPedestal: false, hasCoinBurst: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_coin_stack_icon', 'fintech_credit_card_icon', 'ceramic_vault_safe_icon', 'savings_growth_chart_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['blush_porcelain', 'mint_celadon', 'royal_cobalt', 'cream_gold'], 'blush_porcelain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellyPlumpness = clamp(options.bellyPlumpness, 0.85, 1.18, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasCoinBurst = options.hasCoinBurst !== undefined ? Boolean(options.hasCoinBurst) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bellyPlumpness, hasPedestal, hasCoinBurst, nightMode, scale: S });

    const PALETTES = {
        blush_porcelain: { glaze: '#F7B7C4', snout: '#F294A8', blush: '#FF7D8E', brass: '#D4A24C', plinth: '#262B36', cork: '#9C6B3F', collar: '#C93B4B', glow: '#FF9E2C' },
        mint_celadon: { glaze: '#A8DEC9', snout: '#86CCB2', blush: '#FF9A9E', brass: '#D4A24C', plinth: '#243036', cork: '#9C6B3F', collar: '#2E6F40', glow: '#00E5FF' },
        royal_cobalt: { glaze: '#3B74D6', snout: '#689DF0', blush: '#FF8A80', brass: '#E0B25A', plinth: '#1E2330', cork: '#7D5636', collar: '#D4A24C', glow: '#00E5FF' },
        cream_gold: { glaze: '#FFF4E2', snout: '#F4D8B4', blush: '#FF9E8A', brass: '#D9A543', plinth: '#2B2420', cork: '#8F623A', collar: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.blush_porcelain;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const deckH = hasPedestal ? 0.026 * S : 0;
    const baseY = plinthH + deckH;
    const padH = 0.022 * S;
    const legH = 0.13 * S;
    const bodyLen = 0.78 * S;
    const bodyHalfL = bodyLen * 0.5;
    const rBodyX = 0.275 * S * bellyPlumpness;
    const rBodyY = 0.255 * S * bellyPlumpness;
    const bodyCenterY = baseY + padH + legH + rBodyY * 0.74;

    const L = strictLayout({
        S,
        plinthW: 0.82 * S,
        plinthH,
        plinthD: 0.94 * S,
        deckH,
        baseY,
        padH,
        legH,
        bodyLen,
        bodyHalfL,
        rBodyX,
        rBodyY,
        bodyCenterY,
        snoutW: 0.21 * S,
        snoutH: 0.155 * S,
        snoutD: 0.115 * S,
        rEye: 0.042 * S,
        rCoin: 0.125 * S,
        coinThick: 0.026 * S,
        rOrbit: Math.max(rBodyX, bodyHalfL) * 1.18 + 0.09 * S,
        hasPedestal,
        hasCoinBurst
    });

    const matGlaze = makeMat('mat_piggy_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.18, metalness: 0.04, hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.08, aoMode: 'warm'
    });
    const matSnout = makeMat('mat_piggy_snout', 'organic_skin', {
        color: pal.snout, roughness: 0.34, metalness: 0.02, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matBlush = makeMat('mat_piggy_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_piggy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_piggy_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matCork = makeMat('mat_piggy_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.74, metalness: 0.02, microKind: 'cork'
    });
    const matCollar = makeMat('mat_piggy_collar', 'cloth_accent', {
        color: pal.collar, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matGlow = makeMat('mat_piggy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.blush_porcelain;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_piggy_glaze) matByName.mat_piggy_glaze.color.set(p.glaze);
        if (matByName.mat_piggy_snout) matByName.mat_piggy_snout.color.set(p.snout);
        if (matByName.mat_piggy_blush) matByName.mat_piggy_blush.color.set(p.blush);
        if (matByName.mat_piggy_brass) matByName.mat_piggy_brass.color.set(p.brass);
        if (matByName.mat_piggy_plinth) matByName.mat_piggy_plinth.color.set(p.plinth);
        if (matByName.mat_piggy_collar) matByName.mat_piggy_collar.color.set(p.collar);
        if (matByName.mat_piggy_glow) {
            matByName.mat_piggy_glow.color.set(g);
            setDayEmissive(matByName.mat_piggy_glow, g, 0.28);
            setNightEmissive(matByName.mat_piggy_glow, g, 1.45);
        }
    });

    const evalBodyFrac = (u) => {
        const c = Math.max(-1, Math.min(1, u));
        return Math.sqrt(Math.max(0, 1 - c * c)) * (1 + 0.04 * c);
    };

    // 1. Optional Showcase Pedestal & Spec Plaque
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deck = makeMesh('showcase_plinth_deck', makeRoundedBox(L.plinthW - 0.06 * S, L.deckH, L.plinthD - 0.06 * S, 0.010 * S, 2, roleProfile.smoothness), matBrass);
        deck.position.set(0, L.plinthH + L.deckH * 0.5, 0);
        animGroup.add(deck);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const rearVent = makeMesh('showcase_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.52, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S), matPlinth);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_piggy_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#131822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SAVINGS +12%', 38, h * 0.38, w - 76);
            ctx2d.fillStyle = '#2B3342';
            ctx2d.fillRect(38, h * 0.66, w - 76, 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(38, h * 0.66, (w - 76) * 0.72, 20);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const spareCoinGeo = new THREE.CylinderGeometry(0.062 * S, 0.062 * S, 0.016 * S, 18);
        const spareCoin1 = makeMesh('plinth_spare_coin_1', spareCoinGeo, matBrass);
        spareCoin1.position.set(-0.27 * S, L.baseY + 0.008 * S, 0.31 * S);
        const spareCoin2 = makeMesh('plinth_spare_coin_2', spareCoinGeo, matBrass);
        spareCoin2.position.set(-0.255 * S, L.baseY + 0.024 * S, 0.295 * S);
        animGroup.add(spareCoin1, spareCoin2);
        spareCoinGeo.dispose();
    }

    // 2. Sculpted Ceramic Piggy Body (Watertight Lathe Profile along +Z)
    const bodyPairs = [[0, -L.bodyHalfL]];
    const bodySegs = 22;
    for (let i = 1; i < bodySegs; i++) {
        const u = -1 + (2 * i) / bodySegs;
        bodyPairs.push([L.rBodyX * evalBodyFrac(u), u * L.bodyHalfL]);
    }
    bodyPairs.push([0, L.bodyHalfL]);

    const bodyGeo = makeLatheProfile(bodyPairs, 28, [1.0, 1.0, L.rBodyY / L.rBodyX]);
    const piggyBody = markNamedPart(makeMesh('piggy_ceramic_body', bodyGeo, matGlaze));
    piggyBody.rotation.x = Math.PI * 0.5;
    piggyBody.position.set(0, L.bodyCenterY, 0);
    animGroup.add(piggyBody);

    // 3. Snout, Nostrils, Glossy Eyes & Rosy Cheeks
    const snoutZ = L.bodyHalfL + 0.014 * S;
    const snoutY = L.bodyCenterY - 0.018 * S;
    const snout = markNamedPart(makeMesh('piggy_snout', makeRoundedBox(L.snoutW, L.snoutH, L.snoutD, 0.052 * S, 3, 2.5), matSnout));
    snout.position.set(0, snoutY, snoutZ);
    animGroup.add(snout);

    const nostrilGeo = makeRoundedBox(0.024 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const nostril = makeMesh(`piggy_nostril_${sx > 0 ? 'l' : 'r'}`, nostrilGeo, matPlinth);
        nostril.position.set(sx * 0.044 * S, snoutY + 0.004 * S, snoutZ + L.snoutD * 0.5 - 0.004 * S);
        animGroup.add(nostril);
    }
    nostrilGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const eyeRes = buildStylizedEye(`piggy_eye_${sideTag}`, {
            radius: L.rEye,
            irisColor: '#252B36',
            scleraColor: '#FFF9F2',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.72,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.glaze,
            skinMat: matGlaze
        });
        eyeRes.group.position.set(sx * L.rBodyX * 0.44, L.bodyCenterY + L.rBodyY * 0.34, L.bodyHalfL * 0.76);
        eyeRes.group.rotation.set(-0.12, sx * 0.28, 0);
        animGroup.add(eyeRes.group);

        const cheek = makeMesh(`piggy_cheek_${sideTag}`, makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.55 }), matBlush);
        cheek.position.set(sx * L.rBodyX * 0.62, L.bodyCenterY - L.rBodyY * 0.05, L.bodyHalfL * 0.66);
        cheek.rotation.set(0.06, sx * 0.45, 0);
        animGroup.add(cheek);
    }

    // 4. Sculpted Piggy Ears (Outer Porcelain + Inner Satin Pad)
    const earPts = [
        [-0.062 * S, 0],
        [0.062 * S, 0],
        [0.052 * S, 0.115 * S],
        [0.012 * S, 0.165 * S],
        [-0.046 * S, 0.125 * S]
    ];
    const earOuterGeo = makeBeveledExtrude(earPts, 0.036 * S, 0.012 * S, { bevelSegments: 3, cornerRadius: 0.016 * S });
    const innerEarPts = [
        [-0.038 * S, 0.016 * S],
        [0.038 * S, 0.016 * S],
        [0.030 * S, 0.098 * S],
        [0.006 * S, 0.130 * S],
        [-0.028 * S, 0.102 * S]
    ];
    const earInnerGeo = makeBeveledExtrude(innerEarPts, 0.016 * S, 0.005 * S, { bevelSegments: 2, cornerRadius: 0.010 * S });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const earGroup = new THREE.Group();
        earGroup.name = `piggy_ear_grp_${sideTag}`;
        earGroup.position.set(sx * L.rBodyX * 0.50, L.bodyCenterY + L.rBodyY * 0.72, L.bodyHalfL * 0.42);
        earGroup.rotation.set(0.32, sx * 0.24, -sx * 0.48);

        const earOuter = markNamedPart(makeMesh(`piggy_ear_${sideTag}`, earOuterGeo, matGlaze));
        const earInner = makeMesh(`piggy_ear_inner_${sideTag}`, earInnerGeo, matSnout);
        earInner.position.set(0, 0, 0.016 * S);
        earGroup.add(earOuter, earInner);
        animGroup.add(earGroup);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // 5. Four Sturdy Chubby Ceramic Legs + Anti-Slip Cork/Rubber Foot Pads
    const legTotalH = L.legH + 0.065 * S;
    const legPairs = [
        [0, 0],
        [0.056 * S, 0.004 * S],
        [0.064 * S, legTotalH * 0.35],
        [0.076 * S, legTotalH * 0.78],
        [0.072 * S, legTotalH],
        [0, legTotalH]
    ];
    const legGeo = makeLatheProfile(legPairs, 16);
    const padGeo = new THREE.CylinderGeometry(0.054 * S, 0.058 * S, L.padH, 16);

    const legCoords = [
        { tag: 'fl', x: 1, z: 1 },
        { tag: 'fr', x: -1, z: 1 },
        { tag: 'bl', x: 1, z: -1 },
        { tag: 'br', x: -1, z: -1 }
    ];
    for (const lc of legCoords) {
        const lx = lc.x * L.rBodyX * 0.50;
        const lz = lc.z * L.bodyHalfL * 0.46;
        const leg = makeMesh(`piggy_leg_${lc.tag}`, legGeo, matGlaze);
        leg.position.set(lx, L.baseY + L.padH - 0.004 * S, lz);
        const pad = makeMesh(`piggy_foot_pad_${lc.tag}`, padGeo, matCork);
        pad.position.set(lx, L.baseY + L.padH * 0.5, lz);
        animGroup.add(leg, pad);
    }
    legGeo.dispose();
    padGeo.dispose();

    // 6. Neck Collar & Asymmetric Savings Charm Tag (Hero Asymmetry)
    const uCollar = 0.34;
    const collarFrac = evalBodyFrac(uCollar);
    const rCollarX = L.rBodyX * collarFrac;
    const rCollarY = L.rBodyY * collarFrac;
    const collarGeo = new THREE.TorusGeometry(rCollarX, 0.018 * S, 10, 32);
    const collarMesh = markNamedPart(makeMesh('piggy_neck_collar', collarGeo, matCollar));
    collarMesh.scale.set(1.0, rCollarY / rCollarX, 1.0);
    collarMesh.position.set(0, L.bodyCenterY, uCollar * L.bodyHalfL);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const charmAng = -0.35;
    const charmX = Math.sin(charmAng) * (rCollarX + 0.022 * S);
    const charmY = L.bodyCenterY - Math.cos(charmAng) * (rCollarY + 0.026 * S);
    const charmZ = uCollar * L.bodyHalfL + 0.022 * S;
    const charmRing = makeMesh('piggy_charm_ring', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 16), matBrass);
    charmRing.position.set(charmX, charmY + 0.028 * S, charmZ);
    const charmDisk = markNamedPart(makeMesh('piggy_charm_tag', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.012 * S, 18), matBrass));
    charmDisk.rotation.x = Math.PI * 0.5;
    charmDisk.position.set(charmX, charmY, charmZ);
    animGroup.add(charmRing, charmDisk);

    // 7. Dorsal Brass Coin Slot Assembly (Top-Down Hero Detail)
    const slotBaseY = L.bodyCenterY + L.rBodyY - 0.012 * S;
    const slotBezel = markNamedPart(makeMesh('piggy_coin_slot_bezel', makeRoundedBox(0.095 * S, 0.034 * S, 0.275 * S, 0.014 * S, 2, 2.6), matBrass));
    slotBezel.position.set(0, slotBaseY, -0.02 * S);
    const slotCavity = makeMesh('piggy_coin_slot_cavity', makeRecessedPanel(0.062 * S, 0.026 * S, 0.225 * S, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' }), matPlinth);
    slotCavity.position.set(0, slotBaseY + 0.012 * S, -0.02 * S);
    const slotGlow = makeMesh('piggy_coin_slot_glow', makeRoundedBox(0.022 * S, 0.008 * S, 0.175 * S, 0.003 * S, 2, 2.4), matGlow, false);
    slotGlow.position.set(0, slotBaseY + 0.014 * S, -0.02 * S);
    animGroup.add(slotBezel, slotCavity, slotGlow);

    // 8. Back 3/4 Detail: Curly Ceramic Piggy Tail & Underside Stopper Plug
    const tailPts = [];
    const tailSegs = 22;
    const tailRootZ = -L.bodyHalfL + 0.028 * S;
    const tailRootY = L.bodyCenterY + L.rBodyY * 0.16;
    for (let i = 0; i <= tailSegs; i++) {
        const t = i / tailSegs;
        const theta = t * Math.PI * 2.45;
        const rCurl = (0.018 + 0.030 * Math.sin(t * Math.PI * 0.85)) * S;
        const tx = Math.sin(theta) * rCurl;
        const ty = tailRootY + (1 - Math.cos(theta)) * rCurl * 0.72 + t * 0.035 * S;
        const tz = tailRootZ - t * 0.135 * S;
        tailPts.push([tx, ty, tz]);
    }
    const tailRadii = [0.026 * S, 0.020 * S, 0.015 * S, 0.011 * S];
    const piggyTail = markNamedPart(makeMesh('piggy_curly_tail', makeTaperedTube(tailPts, tailRadii, 24, 10, { capEnds: true }), matGlaze));
    animGroup.add(piggyTail);

    const bellyBotY = L.bodyCenterY - L.rBodyY + 0.008 * S;
    const stopperPlug = markNamedPart(makeMesh('piggy_stopper_plug', new THREE.CylinderGeometry(0.082 * S, 0.074 * S, 0.026 * S, 18), matPlinth));
    stopperPlug.position.set(0, bellyBotY, -0.02 * S);
    const stopperTab = makeMesh('piggy_stopper_tab', makeRoundedBox(0.056 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4), matBrass);
    stopperTab.position.set(0, bellyBotY - 0.014 * S, -0.02 * S);
    animGroup.add(stopperPlug, stopperTab);

    // 9. Animated Gold Coin Burst & Orbital Sparkle Ring
    const matCoinDecal = makeCanvasDecal('mat_piggy_coin_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5B452';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF0B8';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#7A5016';
        ctx2d.font = 'bold 132px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('$', w * 0.5, h * 0.53, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.54 });

    let topLabelY = slotBaseY + 0.18 * S;

    if (L.hasCoinBurst) {
        const coinCenterY = slotBaseY + L.rCoin + 0.068 * S;
        topLabelY = coinCenterY + L.rCoin + 0.14 * S;

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coinCenterY, -0.02 * S], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
        }));

        const coinRimGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, L.coinThick, 26);
        const heroCoin = markNamedPart(makeMesh('piggy_hero_coin', coinRimGeo, matBrass));
        heroCoin.rotation.z = Math.PI * 0.5;
        heroCoin.userData.allowFloat = true;
        corePivot.add(heroCoin);
        coinRimGeo.dispose();

        const coinGlowRing = makeMesh('piggy_hero_coin_halo', new THREE.TorusGeometry(L.rCoin + 0.008 * S, 0.007 * S, 8, 28), matGlow, false);
        coinGlowRing.rotation.y = Math.PI * 0.5;
        coinGlowRing.userData.allowFloat = true;
        corePivot.add(coinGlowRing);

        const decalSize = L.rCoin * 1.66;
        const coinFaceL = mountSurfaceDecal('piggy_coin_face_l', heroCoin, matCoinDecal, [decalSize, decalSize], {
            face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: corePivot
        });
        if (coinFaceL) coinFaceL.userData.allowFloat = true;
        const coinFaceR = mountSurfaceDecal('piggy_coin_face_r', heroCoin, matCoinDecal, [decalSize, decalSize], {
            face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: corePivot
        });
        if (coinFaceR) coinFaceR.userData.allowFloat = true;

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyCenterY + 0.04 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
        }));

        const orbitRing = makeMesh('piggy_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 36), matBrass, false);
        orbitRing.rotation.set(Math.PI * 0.5 - 0.24, 0, 0.18);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);

        const miniCoinGeo = new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.014 * S, 16);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const mc = makeMesh(`piggy_orbit_coin_${idx + 1}`, miniCoinGeo, matBrass, false);
            mc.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * 0.09 * S + 0.04 * S, Math.sin(ang) * L.rOrbit);
            mc.rotation.set(0.35, -ang, Math.PI * 0.5);
            mc.userData.allowFloat = true;
            ringPivot.add(mc);
        }
        miniCoinGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_piggy_bank_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}