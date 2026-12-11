// Asset: webbed_foot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi amphibian webbed foot loot pickup with scalloped webbing,
// suction-pad/claw tips, asymmetric alchemy charm tag, glowing mana bead, and skinned tassel.

export const meta = {
    id: 'webbed_foot',
    name: 'Swamp Webbed Foot',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'alchemy_ingredient', 'lucky_charm'],
    sceneTags: ['webbed_foot', 'amphibian', 'frog', 'swamp', 'loot', 'pickup', 'alchemy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        species: { type: 'select', group: 'style', default: 'swamp_frog', options: ['swamp_frog', 'golden_duck', 'abyssal_triton'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        webSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        tipStyle: { type: 'select', group: 'structure', default: 'suction_pads', options: ['suction_pads', 'curved_claws'] },
        hasCharmTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Swamp Frog Foot',
            values: { species: 'swamp_frog', accentColor: '', webSpread: 1.0, tipStyle: 'suction_pads', hasCharmTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Pond Foot',
            values: { species: 'swamp_frog', accentColor: '', webSpread: 0.78, tipStyle: 'suction_pads', hasCharmTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Abyssal Triton Claw',
            values: { species: 'abyssal_triton', accentColor: '', webSpread: 1.22, tipStyle: 'curved_claws', hasCharmTag: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Marsh Charm',
            values: { species: 'abyssal_triton', accentColor: '#00E5FF', webSpread: 1.06, tipStyle: 'suction_pads', hasCharmTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Golden Waterfowl Foot',
            values: { species: 'golden_duck', accentColor: '#FF9E2C', webSpread: 1.12, tipStyle: 'curved_claws', hasCharmTag: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['marsh_elixir_vial', 'swamp_alchemist_satchel', 'lily_pad_mana_orb', 'bog_witch_cauldron'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeRoundedBox, makeTaperedTube,
        makeLatheProfile, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeBonePivot, makeSkinnedTube,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const species = pick(options.species, ['swamp_frog', 'golden_duck', 'abyssal_triton'], 'swamp_frog');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const webSpread = clamp(options.webSpread, 0.78, 1.22, 1.0);
    const tipStyle = pick(options.tipStyle, ['suction_pads', 'curved_claws'], 'suction_pads');
    const hasCharmTag = options.hasCharmTag !== undefined ? Boolean(options.hasCharmTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ species, accentColor, webSpread, tipStyle, hasCharmTag, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: hasCharmTag ? 'epic' : 'rare'
    });

    const PALETTES = {
        swamp_frog: {
            skin: '#4B9B52',
            spot: '#2B6235',
            web: '#8FD67A',
            pad: '#F2B872',
            claw: '#E9DFC8',
            leather: '#6B4426',
            brass: '#D4A24C',
            tag: '#E8D5B0',
            glow: '#7CFF6B'
        },
        golden_duck: {
            skin: '#E68A2E',
            spot: '#C46218',
            web: '#F7B85C',
            pad: '#FFD080',
            claw: '#4E3A2B',
            leather: '#5A3A22',
            brass: '#D8AB4E',
            tag: '#F0DEC0',
            glow: '#FF9E2C'
        },
        abyssal_triton: {
            skin: '#2B7D8C',
            spot: '#194B5C',
            web: '#5EC4D4',
            pad: '#9CEBFF',
            claw: '#D6E8EE',
            leather: '#3E3248',
            brass: '#C4A662',
            tag: '#D8DFEA',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[species] || PALETTES.swamp_frog;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        webSpread,
        ankleBaseY: 0.044 * S,
        ankleTopY: 0.206 * S,
        ankleBaseZ: -0.056 * S,
        ankleTopZ: -0.104 * S,
        rAnkleBase: 0.048 * S,
        rAnkleMid: 0.040 * S,
        rAnkleTop: 0.036 * S,
        archY: 0.042 * S,
        archZ: -0.008 * S,
        heelW: 0.094 * S,
        heelH: 0.026 * S,
        heelD: 0.102 * S,
        toeBaseY: 0.030 * S,
        toeMidY: 0.023 * S,
        toeTipY: 0.017 * S,
        toeSideLen: 0.172 * S,
        toeCenterLen: 0.214 * S,
        rToeRoot: 0.024 * S,
        rToeMid: 0.0185 * S,
        rToeTip: 0.0145 * S,
        rPad: 0.025 * S,
        webY: 0.018 * S,
        webThick: 0.0075 * S,
        cuffY: 0.148 * S,
        cuffZ: -0.090 * S,
        rCuff: 0.044 * S,
        rOrb: 0.022 * S,
        footH: 0.215 * S,
        footLen: 0.36 * S
    });

    const matSkin = makeMat('mat_foot_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.56, metalness: 0.02,
        microKind: 'scales', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matSpot = makeMat('mat_foot_spot', 'organic_skin', {
        color: pal.spot, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matWeb = makeMat('mat_foot_webbing', 'secondary_trim', {
        color: pal.web, roughness: 0.30, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.06
    });
    const matPad = makeMat('mat_foot_pad', 'organic_skin', {
        color: pal.pad, roughness: 0.24, metalness: 0.04, aoMode: 'warm'
    });
    const matClaw = makeMat('mat_foot_claw', 'stone_mineral', {
        color: pal.claw, roughness: 0.18, metalness: 0.08, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_ankle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_ankle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTag = makeMat('mat_charm_tag', 'wood_natural', {
        color: pal.tag, roughness: 0.76, metalness: 0.02, microKind: 'cork'
    });
    const matGlow = makeMat('mat_mana_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_charm_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#B87A2A';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.36, h * 0.54);
        ctx.lineTo(w * 0.64, h * 0.54);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#4A2E1A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AQUA', w * 0.5, h * 0.80, w * 0.74);
    }, { size: 256, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.species] || PALETTES.swamp_frog;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foot_skin) matByName.mat_foot_skin.color.set(p.skin);
        if (matByName.mat_foot_spot) matByName.mat_foot_spot.color.set(p.spot);
        if (matByName.mat_foot_webbing) matByName.mat_foot_webbing.color.set(p.web);
        if (matByName.mat_foot_pad) matByName.mat_foot_pad.color.set(p.pad);
        if (matByName.mat_foot_claw) matByName.mat_foot_claw.color.set(p.claw);
        if (matByName.mat_ankle_leather) matByName.mat_ankle_leather.color.set(p.leather);
        if (matByName.mat_ankle_brass) matByName.mat_ankle_brass.color.set(p.brass);
        if (matByName.mat_charm_tag) matByName.mat_charm_tag.color.set(p.tag);
        if (matByName.mat_mana_glow) {
            matByName.mat_mana_glow.color.set(g);
            setDayEmissive(matByName.mat_mana_glow, g, 0.38);
            setNightEmissive(matByName.mat_mana_glow, g, 1.55);
        }
    });

    // Primary: Ankle stump, top trophy cap, midfoot arch & ground-flush heel pad
    const anklePts = [
        [0, L.ankleBaseY, L.ankleBaseZ],
        [0, (L.ankleBaseY + L.ankleTopY) * 0.52, (L.ankleBaseZ + L.ankleTopZ) * 0.56],
        [0, L.ankleTopY, L.ankleTopZ]
    ];
    const ankleGeo = makeTaperedTube(anklePts, [L.rAnkleBase, L.rAnkleMid, L.rAnkleTop], 12, 14, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('foot_ankle_stump', ankleGeo, matSkin)));
    ankleGeo.dispose();

    const ankleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rAnkleTop * 1.04, 0],
        [L.rAnkleTop * 1.08, 0.012 * S],
        [L.rAnkleTop * 0.78, 0.022 * S],
        [0, 0.024 * S]
    ], 14));
    const ankleCap = makeMesh('foot_ankle_cap', ankleCapGeo, matClaw);
    ankleCap.position.set(0, L.ankleTopY - 0.004 * S, L.ankleTopZ);
    ankleCap.rotation.x = -0.24;
    animGroup.add(markNamedPart(ankleCap));
    ankleCapGeo.dispose();

    const archGeo = makeSmoothBlob(0.066 * S, {
        wSeg: 14, hSeg: 10, amp: 0.045, freq: 2.1,
        scaleX: 1.20, scaleY: 0.62, scaleZ: 1.32, seed: 11
    });
    const archMesh = makeMesh('foot_arch_body', archGeo, matSkin);
    archMesh.position.set(0, L.archY, L.archZ);
    animGroup.add(markNamedPart(archMesh));
    archGeo.dispose();

    const heelGeo = makeRoundedBox(L.heelW, L.heelH, L.heelD, 0.011 * S, 2, 2.35);
    const heelMesh = makeMesh('foot_heel_pad', heelGeo, matPad);
    heelMesh.position.set(0, L.heelH * 0.5, -0.044 * S);
    animGroup.add(markNamedPart(heelMesh));
    heelGeo.dispose();

    // Primary: Three fanned webbed toes
    const toeSpecs = [
        { tag: 'l', ang: +0.52 * L.webSpread, len: L.toeSideLen, seed: 21 },
        { tag: 'c', ang: 0.0, len: L.toeCenterLen, seed: 22 },
        { tag: 'r', ang: -0.52 * L.webSpread, len: L.toeSideLen, seed: 23 }
    ];
    const toeData = [];

    for (const [idx, spec] of toeSpecs.entries()) {
        const sA = Math.sin(spec.ang);
        const cA = Math.cos(spec.ang);
        const root = [sA * 0.032 * S, L.toeBaseY, 0.024 * S + cA * 0.016 * S];
        const mid = [root[0] + sA * spec.len * 0.52, L.toeMidY, root[2] + cA * spec.len * 0.52];
        const tip = [root[0] + sA * spec.len, L.toeTipY, root[2] + cA * spec.len];
        const webAnchor = [root[0] + sA * spec.len * 0.82, L.webY, root[2] + cA * spec.len * 0.82];
        toeData.push({ spec, sA, cA, root, mid, tip, webAnchor });

        const shaftGeo = makeTaperedTube([root, mid, tip], [L.rToeRoot, L.rToeMid, L.rToeTip], 12, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`toe_${spec.tag}_shaft`, shaftGeo, matSkin)));
        shaftGeo.dispose();

        const knkGeo = makeSmoothBlob(0.021 * S, {
            wSeg: 10, hSeg: 8, amp: 0.035, freq: 2.0,
            scaleX: 1.06, scaleY: 0.90, scaleZ: 1.15, seed: spec.seed
        });
        const knkMesh = makeMesh(`toe_${spec.tag}_knuckle`, knkGeo, matSkin);
        knkMesh.position.set(mid[0], mid[1] + 0.005 * S, mid[2]);
        knkMesh.rotation.y = spec.ang;
        animGroup.add(knkMesh);
        knkGeo.dispose();

        if (tipStyle === 'suction_pads') {
            const padGeo = makeSmoothBlob(L.rPad, {
                wSeg: 12, hSeg: 8, amp: 0.02, freq: 1.8,
                scaleX: 1.18, scaleY: 0.66, scaleZ: 1.18, seed: 31 + idx
            });
            const padMesh = makeMesh(`toe_${spec.tag}_pad`, padGeo, matPad);
            padMesh.position.set(tip[0] + sA * 0.010 * S, 0.016 * S, tip[2] + cA * 0.010 * S);
            padMesh.rotation.y = spec.ang;
            animGroup.add(markNamedPart(padMesh));
            padGeo.dispose();

            const discGeo = makeLatheProfile([
                [0, 0], [L.rPad * 0.92, 0], [L.rPad * 0.96, 0.006 * S], [0, 0.008 * S]
            ], 12);
            const discMesh = makeMesh(`toe_${spec.tag}_pad_sole`, discGeo, matSpot);
            discMesh.position.set(tip[0] + sA * 0.010 * S, 0.001 * S, tip[2] + cA * 0.010 * S);
            animGroup.add(discMesh);
            discGeo.dispose();
        } else {
            const clawPts = [
                [tip[0] - sA * 0.006 * S, tip[1] + 0.002 * S, tip[2] - cA * 0.006 * S],
                [tip[0] + sA * 0.024 * S, tip[1] + 0.004 * S, tip[2] + cA * 0.024 * S],
                [tip[0] + sA * 0.048 * S, 0.006 * S, tip[2] + cA * 0.048 * S]
            ];
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [L.rToeTip * 0.95, L.rToeTip * 0.62, 0.003 * S], 10, 8, { capEnds: true }));
            animGroup.add(markNamedPart(makeMesh(`toe_${spec.tag}_claw`, clawGeo, matClaw)));
            clawGeo.dispose();

            const sheathGeo = makeRoundedBox(L.rToeTip * 2.35, L.rToeTip * 1.9, 0.016 * S, 0.005 * S, 1, 2.4);
            const sheath = makeMesh(`toe_${spec.tag}_claw_sheath`, sheathGeo, matSpot);
            sheath.position.set(tip[0] - sA * 0.004 * S, tip[1] + 0.002 * S, tip[2] - cA * 0.004 * S);
            sheath.rotation.y = spec.ang;
            animGroup.add(sheath);
            sheathGeo.dispose();
        }
    }

    // Asymmetric medial rear dewclaw
    const dewAng = 2.36;
    const dewS = Math.sin(dewAng), dewC = Math.cos(dewAng);
    const dewRoot = [0.032 * S, 0.026 * S, -0.054 * S];
    const dewTip = [dewRoot[0] + dewS * 0.068 * S, 0.015 * S, dewRoot[2] + dewC * 0.068 * S];
    const dewGeo = makeTaperedTube([dewRoot, [dewRoot[0] + dewS * 0.036 * S, 0.021 * S, dewRoot[2] + dewC * 0.036 * S], dewTip], [0.017 * S, 0.013 * S, 0.010 * S], 8, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('toe_dewclaw_shaft', dewGeo, matSkin)));
    dewGeo.dispose();

    const dewTipGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.15, seed: 41 });
    const dewTipMesh = makeMesh('toe_dewclaw_tip', dewTipGeo, tipStyle === 'suction_pads' ? matPad : matClaw);
    dewTipMesh.position.set(dewTip[0] + dewS * 0.008 * S, 0.013 * S, dewTip[2] + dewC * 0.008 * S);
    animGroup.add(dewTipMesh);
    dewTipGeo.dispose();

    // Primary: Scalloped interdigital webbing membranes + subtle ridge veins
    const webPairs = [
        { tag: 'l', a: toeData[0], b: toeData[1] },
        { tag: 'r', a: toeData[1], b: toeData[2] }
    ];
    for (const pair of webPairs) {
        const pA = pair.a.webAnchor;
        const pB = pair.b.webAnchor;
        const rA = pair.a.root;
        const rB = pair.b.root;
        const archMidX = (rA[0] + rB[0]) * 0.5;
        const archMidZ = (rA[2] + rB[2]) * 0.5;
        const chordMidX = (pA[0] + pB[0]) * 0.5;
        const chordMidZ = (pA[2] + pB[2]) * 0.5;
        const scallopPull = 0.22;
        const scMidX = chordMidX + (archMidX - chordMidX) * scallopPull;
        const scMidZ = chordMidZ + (archMidZ - chordMidZ) * scallopPull;
        const q1X = pA[0] * 0.52 + scMidX * 0.48;
        const q1Z = pA[2] * 0.52 + scMidZ * 0.48;
        const q2X = pB[0] * 0.52 + scMidX * 0.48;
        const q2Z = pB[2] * 0.52 + scMidZ * 0.48;

        const pts2D = [
            [rA[0], rA[2]],
            [pA[0], pA[2]],
            [q1X, q1Z],
            [scMidX, scMidZ],
            [q2X, q2Z],
            [pB[0], pB[2]],
            [rB[0], rB[2]]
        ];
        const webGeo = makeBeveledExtrude(pts2D, L.webThick, 0.0028 * S, { axis: 'z', bevelSegments: 2 });
        const webMesh = makeMesh(`web_membrane_${pair.tag}`, webGeo, matWeb);
        webMesh.rotation.x = Math.PI * 0.5;
        webMesh.position.set(0, L.webY, 0);
        animGroup.add(markNamedPart(webMesh));
        webGeo.dispose();

        const veinPts = [
            [archMidX, L.webY + 0.006 * S, archMidZ + 0.010 * S],
            [(archMidX + scMidX) * 0.5, L.webY + 0.004 * S, (archMidZ + scMidZ) * 0.5],
            [scMidX, L.webY + 0.002 * S, scMidZ]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.0055 * S, 0.0042 * S, 0.003 * S], 8, 6, { capEnds: true });
        animGroup.add(makeMesh(`web_vein_${pair.tag}`, veinGeo, matSkin));
        veinGeo.dispose();
    }

    // Tertiary: Dorsal amphibian spots/glands for 4-view (top-down & back-3/4) richness
    const dorsalSpots = [
        [0.022, 0.074, 0.014, 0.016, false],
        [-0.026, 0.070, 0.024, 0.014, false],
        [0.004, 0.078, -0.026, 0.017, true],
        [-0.024, 0.098, -0.064, 0.013, false],
        [0.028, 0.118, -0.076, 0.012, true],
        [-0.006, 0.140, -0.116, 0.013, false]
    ];
    for (const [si, [sx, sy, sz, sr, isBio]] of dorsalSpots.entries()) {
        const spotGeo = makeSmoothBlob(sr * S, {
            wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.1, seed: 50 + si
        });
        const useGlow = isBio && nightMode;
        const spotMesh = makeMesh(`dorsal_spot_${si + 1}`, spotGeo, useGlow ? matGlow : matSpot);
        spotMesh.position.set(sx * S, sy * S, sz * S);
        spotMesh.rotation.set((rand() - 0.5) * 0.12, (rand() - 0.5) * 0.3, (rand() - 0.5) * 0.12);
        animGroup.add(spotMesh);
        spotGeo.dispose();
    }

    // Secondary / Structure Knob: Ankle leather trophy cuff, brass ring, specimen tag, mana orb & skinned tassel
    if (hasCharmTag) {
        const cuffGeo = makeLatheProfile([
            [L.rAnkleMid * 0.92, -0.024 * S],
            [L.rCuff, -0.022 * S],
            [L.rCuff * 1.04, 0],
            [L.rCuff, 0.022 * S],
            [L.rAnkleTop * 0.94, 0.024 * S]
        ], 16);
        const cuffMesh = makeMesh('ankle_leather_wrap', cuffGeo, matLeather);
        cuffMesh.position.set(0, L.cuffY, L.cuffZ);
        cuffMesh.rotation.x = -0.24;
        animGroup.add(markNamedPart(cuffMesh));
        cuffGeo.dispose();

        const brassRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCuff * 0.98, -0.008 * S],
            [L.rCuff * 1.14, -0.007 * S],
            [L.rCuff * 1.14, 0.007 * S],
            [L.rCuff * 0.98, 0.008 * S]
        ], 16));
        const brassRing = makeMesh('ankle_brass_ring', brassRingGeo, matBrass);
        brassRing.position.set(0, L.cuffY, L.cuffZ);
        brassRing.rotation.x = -0.24;
        animGroup.add(markNamedPart(brassRing));
        brassRingGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5 + Math.PI * 0.25;
            const stud = makeMesh(`ankle_brass_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(
                Math.cos(a) * L.rCuff * 1.13,
                L.cuffY + Math.sin(a) * 0.006 * S,
                L.cuffZ + Math.sin(a) * L.rCuff * 1.13
            );
            animGroup.add(stud);
        }
        studGeo.dispose();

        // Asymmetric glowing Swamp Mana Bead on +X side of ankle cuff
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.rCuff * 1.24, L.cuffY - 0.002 * S, L.cuffZ + 0.012 * S], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rOrb * 0.92, -0.014 * S], [L.rOrb * 1.12, -0.004 * S],
            [L.rOrb * 1.12, 0.004 * S], [L.rOrb * 0.85, 0.010 * S], [0, 0.008 * S]
        ], 10));
        const bezelMesh = makeMesh('charm_orb_bezel', bezelGeo, matBrass);
        bezelMesh.rotation.z = -Math.PI * 0.5;
        bezelMesh.position.set(-0.008 * S, 0, 0);
        corePivot.add(bezelMesh);
        bezelGeo.dispose();

        const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
        corePivot.add(markNamedPart(makeMesh('charm_mana_orb', orbGeo, matGlow, false)));
        orbGeo.dispose();

        // Asymmetric hanging Alchemical Specimen Tag on -X side
        const cordPts = [
            [-L.rCuff * 1.05, L.cuffY, L.cuffZ + 0.010 * S],
            [-L.rCuff * 1.48, L.cuffY - 0.022 * S, L.cuffZ + 0.022 * S],
            [-L.rCuff * 1.62, L.cuffY - 0.044 * S, L.cuffZ + 0.032 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6, { capEnds: true });
        animGroup.add(makeMesh('charm_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagW = 0.048 * S, tagH = 0.062 * S, tagD = 0.009 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.0035 * S, 1, 2.5);
        const tagMesh = makeMesh('charm_tag_plate', tagGeo, matTag);
        tagMesh.position.set(-L.rCuff * 1.64, L.cuffY - 0.068 * S, L.cuffZ + 0.034 * S);
        tagMesh.rotation.set(0.08, -0.42, -0.14);
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('charm_tag_emblem', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        // Skinned trailing twine tassel on -X rear side of cuff
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [-L.rCuff * 1.08, L.cuffY - 0.006 * S, L.cuffZ - 0.012 * S], {
            role: 'cloth_chain',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        makeSkinnedTube('ankle_twine_tassel', [
            [0, 0, 0],
            [-0.018 * S, -0.034 * S, -0.012 * S],
            [-0.026 * S, -0.072 * S, -0.020 * S],
            [-0.022 * S, -0.098 * S, -0.016 * S]
        ], [0.0055 * S, 0.0045 * S, 0.0040 * S, 0.0085 * S], matLeather, {
            boneCount: 3,
            bonePrefix: 'tassel',
            parent: tasselPivot,
            pinRoot: true,
            tubularSeg: 10,
            radialSeg: 6
        });
    }

    addSocket('pickup_center', animGroup, [0, L.footH * 0.42, 0.02 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_webbed_foot_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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