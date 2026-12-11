// Asset: monster_head_saddle_trophy | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi stylized fantasy trophy

export const meta = {
    id: 'monster_head_saddle_trophy',
    name: 'Monster Head Saddle Trophy',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'saddle_trophy', 'bounty_relic'],
    sceneTags: ['monster', 'trophy', 'saddle', 'hunter', 'wyvern', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wyvern_crimson', options: ['wyvern_crimson', 'swamp_fiend', 'frost_drake'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornSweep: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.32, step: 0.06 },
        hasSaddleHarness: { type: 'boolean', group: 'structure', default: true },
        hasBountySeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Wyvern Hunter Trophy',
            values: { colorway: 'wyvern_crimson', accentColor: '', hornSweep: 1.0, hasSaddleHarness: true, hasBountySeal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Swamp Trophy',
            values: { colorway: 'swamp_fiend', accentColor: '', hornSweep: 0.72, hasSaddleHarness: false, hasBountySeal: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Elder Drake Trophy',
            values: { colorway: 'frost_drake', accentColor: '', hornSweep: 1.32, hasSaddleHarness: true, hasBountySeal: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Cursed Night Bounty',
            values: { colorway: 'wyvern_crimson', accentColor: '#FF9E2C', hornSweep: 1.06, hasSaddleHarness: true, hasBountySeal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unsealed Frost Trophy',
            values: { colorway: 'frost_drake', accentColor: '#00E5FF', hornSweep: 1.18, hasSaddleHarness: true, hasBountySeal: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        makeCurvedPatch, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater,
        inferPropVfxRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wyvern_crimson', 'swamp_fiend', 'frost_drake'], 'wyvern_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornSweep = clamp(options.hornSweep, 0.72, 1.32, 1.0);
    const hasSaddleHarness = options.hasSaddleHarness !== undefined ? Boolean(options.hasSaddleHarness) : true;
    const hasBountySeal = options.hasBountySeal !== undefined ? Boolean(options.hasBountySeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornSweep, hasSaddleHarness, hasBountySeal, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'epic', hostRoleTrack: 'orc_monster'
    });

    const PALETTES = {
        wyvern_crimson: {
            hide: '#7E2E3A', horn: '#DFD0B5', leather: '#52321E', rope: '#A8895E',
            brass: '#D4A24C', iron: '#3A414A', gum: '#5C1E2B', glow: '#FF9E2C'
        },
        swamp_fiend: {
            hide: '#3E6245', horn: '#CFC6B0', leather: '#5A3822', rope: '#9C8258',
            brass: '#B88B4A', iron: '#353C44', gum: '#4D2330', glow: '#00E5FF'
        },
        frost_drake: {
            hide: '#3B5D82', horn: '#E4EDF5', leather: '#363B48', rope: '#9E9484',
            brass: '#B8C4D0', iron: '#2F3640', gum: '#4A203A', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wyvern_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornSweep,
        rCollarBot: 0.122 * S,
        rCollarTop: 0.104 * S,
        collarH: 0.086 * S,
        headLen: 0.285 * S,
        craniumW: 0.195 * S,
        craniumH: 0.175 * S,
        snoutW: 0.118 * S,
        snoutH: 0.102 * S,
        headCenterY: 0.168 * S,
        headPivotZ: -0.052 * S,
        rSeal: 0.042 * S,
        rGem: 0.020 * S,
        rRing: 0.028 * S,
        hookBaseY: 0.315 * S,
        hookTopY: 0.445 * S
    });

    const matHide = makeMat('mat_monster_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.50, metalness: 0.04,
        microKind: 'scales', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matHorn = makeMat('mat_monster_horn', 'stone_mineral', {
        color: pal.horn, roughness: 0.72, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_saddle_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm'
    });
    const matRope = makeMat('mat_hemp_rope', 'wood_natural', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microKind: 'woven_basket', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_trophy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGum = makeMat('mat_monster_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matGem = makeMat('mat_bounty_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_bounty_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B1820';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E5B95C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.08);
        ctx.lineTo(cx + r * 0.20, cy + r * 0.50);
        ctx.lineTo(cx, cy + r * 0.24);
        ctx.lineTo(cx - r * 0.20, cy + r * 0.50);
        ctx.lineTo(cx - r * 0.34, cy - r * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B1820';
        ctx.beginPath();
        ctx.arc(cx - r * 0.12, cy - r * 0.06, r * 0.07, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.12, cy - r * 0.06, r * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.42, metalness: 0.18, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wyvern_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monster_hide) matByName.mat_monster_hide.color.set(p.hide);
        if (matByName.mat_monster_horn) matByName.mat_monster_horn.color.set(p.horn);
        if (matByName.mat_saddle_leather) matByName.mat_saddle_leather.color.set(p.leather);
        if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
        if (matByName.mat_trophy_brass) matByName.mat_trophy_brass.color.set(p.brass);
        if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
        if (matByName.mat_monster_gum) matByName.mat_monster_gum.color.set(p.gum);
        if (matByName.mat_bounty_gem) {
            matByName.mat_bounty_gem.color.set(g);
            setDayEmissive(matByName.mat_bounty_gem, g, 0.32);
            setNightEmissive(matByName.mat_bounty_gem, g, 1.55);
        }
    });

    // 1. Grounded Saddle-Trophy Leather Neck Collar & Iron Backing Plinth
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCollarBot * 1.04, 0], [L.rCollarBot * 1.04, 0.014 * S],
        [L.rCollarBot * 0.96, 0.022 * S], [0, 0.022 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('trophy_iron_base_plate', plinthGeo, matIron)));
    plinthGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0.018 * S], [L.rCollarBot, 0.018 * S], [L.rCollarBot * 0.97, L.collarH * 0.45],
        [L.rCollarTop * 1.06, L.collarH * 0.85], [L.rCollarTop, L.collarH],
        [L.rCollarTop * 0.72, L.collarH + 0.026 * S], [0, L.collarH + 0.026 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('trophy_leather_collar', collarGeo, matLeather)));
    collarGeo.dispose();

    const ropePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = L.rCollarBot * 0.99;
        ropePts.push([Math.cos(a) * r, 0.048 * S + Math.sin(a * 4) * 0.002 * S, Math.sin(a) * r]);
    }
    const collarRopeGeo = makeTaperedTube(ropePts, 0.011 * S, 24, 7, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('collar_cinch_rope', collarRopeGeo, matRope)));
    collarRopeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * (L.rCollarBot * 0.99), 0.028 * S, Math.sin(a) * (L.rCollarBot * 0.99));
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Asymmetric side cinch buckle (-X / +Z) and rear saddle anchor D-ring (-Z)
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const buckleMesh = makeMesh('collar_side_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(-L.rCollarBot * 0.86, 0.050 * S, L.rCollarBot * 0.54);
    buckleMesh.rotation.y = -0.96;
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const rearRingPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        rearRingPts.push([Math.cos(a) * 0.024 * S, 0.052 * S + Math.sin(a) * 0.024 * S, -L.rCollarBot - 0.012 * S]);
    }
    const rearRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(rearRingPts, 0.006 * S, 16, 6, { closed: true }));
    animGroup.add(makeMesh('collar_rear_anchor_ring', rearRingGeo, matIron));
    rearRingGeo.dispose();

    // Rear cross-laced leather stitching straps for back_34 detail
    animGroup.add(makeStrutBetween(
        'collar_rear_lace_1',
        [-0.036 * S, 0.026 * S, -L.rCollarBot * 0.95],
        [0.036 * S, 0.074 * S, -L.rCollarTop * 0.98],
        0.005 * S, matRope, { embed: 0.008 * S, radialSeg: 6 }
    ));
    animGroup.add(makeStrutBetween(
        'collar_rear_lace_2',
        [0.036 * S, 0.026 * S, -L.rCollarBot * 0.95],
        [-0.036 * S, 0.074 * S, -L.rCollarTop * 0.98],
        0.005 * S, matRope, { embed: 0.008 * S, radialSeg: 6 }
    ));

    // 2. Sculpted Monster Head & Articulated Jaw
    const headPivot = mountPivotAtLocal('trophy_head_pivot', animGroup, [0, L.headCenterY, L.headPivotZ], {
        role: 'head_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-18, 18], z: [-12, 12] }
    });
    const headOffset = makeOffsetGroup(headPivot, 'trophy_head_offset', { rot: [-0.10, 0, 0] });

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.016 * S,
        browRidge: 1.28,
        orbitIndent: 0.85,
        cheekboneFlare: 1.18
    };

    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('monster_cranium_head', headGeo, matHide));
    headOffset.add(headMesh);
    headGeo.dispose();

    const neckBridgeGeo = makeLatheProfile([
        [0, -0.095 * S], [L.rCollarTop * 0.84, -0.095 * S],
        [L.craniumW * 0.42, -0.035 * S], [L.craniumW * 0.36, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const neckBridge = makeMesh('monster_neck_stump', neckBridgeGeo, matHide);
    neckBridge.position.set(0, 0.0, 0.015 * S);
    headOffset.add(neckBridge);
    neckBridgeGeo.dispose();

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, {
        skin: matHide, primary: matHide, trim: matHorn, horn: matHorn,
        nostril: matIron, gum: matGum, teeth: matHorn, tongue: matGum
    }, {
        faceHost: headOffset,
        archetypeRole: 'draconic',
        irisColor: glowHex,
        pupilShape: 'slit',
        gumColor: pal.gum,
        browFierceness: 1.30,
        jawOpenRatio: 0.26,
        hasArticulatedJaw: true,
        fangPairs: 3
    });

    // 3. Sweeping Curved Monster Horns, Cheek Spines, Dorsal Crest & Ears
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pRoot = evalCreatureHeadPoint(headSpec, 0.22, sgn * 36, -0.014 * S);
        const pBase = evalCreatureHeadPoint(headSpec, 0.20, sgn * 40, 0.018 * S);
        const hs = L.hornSweep;
        const hornPts = [
            pRoot,
            pBase,
            [pBase[0] + sgn * 0.068 * S * hs, pBase[1] + 0.048 * S * hs, pBase[2] - 0.056 * S * hs],
            [pBase[0] + sgn * 0.118 * S * hs, pBase[1] + 0.096 * S * hs, pBase[2] - 0.118 * S * hs],
            [pBase[0] + sgn * 0.098 * S * hs, pBase[1] + 0.148 * S * hs, pBase[2] - 0.132 * S * hs]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.028 * S, 0.025 * S, 0.020 * S, 0.012 * S, 0.004 * S], 18, 9);
        headOffset.add(markNamedPart(makeMesh(`monster_horn_${tag}`, hornGeo, matHorn)));
        hornGeo.dispose();

        // Horn root collar ring
        const collarPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            collarPts.push([
                pBase[0] + Math.cos(a) * 0.026 * S,
                pBase[1] + Math.sin(a) * 0.026 * S,
                pBase[2] + Math.sin(a) * 0.010 * S
            ]);
        }
        const hColGeo = makeTaperedTube(collarPts, 0.006 * S, 12, 6, { closed: true });
        headOffset.add(makeMesh(`horn_base_ridge_${tag}`, hColGeo, matHide));
        hColGeo.dispose();

        // Asymmetric brass hunter's ring bound around left horn only
        if (idx === 0) {
            const bandCenter = hornPts[2];
            const bandPts = [];
            for (let k = 0; k < 10; k++) {
                const a = (k / 10) * Math.PI * 2;
                bandPts.push([
                    bandCenter[0] + Math.cos(a) * 0.021 * S,
                    bandCenter[1] + Math.sin(a) * 0.021 * S,
                    bandCenter[2] - Math.cos(a) * 0.008 * S
                ]);
            }
            const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.0055 * S, 12, 6, { closed: true, profile: 'strap' }));
            headOffset.add(makeMesh('horn_trophy_band_l', bandGeo, matBrass));
            bandGeo.dispose();
        }

        // Feral swept ear fin behind horn root
        const pEar = evalCreatureHeadPoint(headSpec, 0.14, sgn * 72, -0.010 * S);
        const earGeo = makeCurvedPatch(0.042 * S, 0.072 * S, 0.012 * S, sgn * 0.6, 0.4, { segX: 4, segY: 5, oval: 0.75 });
        const earMesh = makeMesh(`monster_ear_fin_${tag}`, earGeo, matHide);
        earMesh.position.set(pEar[0] + sgn * 0.014 * S, pEar[1] + 0.012 * S, pEar[2] - 0.020 * S);
        earMesh.rotation.set(-0.48, sgn * 0.92, -sgn * 0.55);
        headOffset.add(earMesh);
        earGeo.dispose();

        // Twin swept cheek spines
        for (let ci = 0; ci < 2; ci++) {
            const pChk = evalCreatureHeadPoint(headSpec, 0.24 + ci * 0.12, sgn * (104 + ci * 8), -0.010 * S);
            const spLen = (0.048 - ci * 0.012) * S * (0.85 + 0.15 * hs);
            const spGeo = makeTaperedTube([
                pChk,
                [pChk[0] + sgn * spLen * 0.65, pChk[1] - spLen * 0.15, pChk[2] - spLen * 0.72]
            ], [0.012 * S, 0.003 * S], 6, 6);
            headOffset.add(makeMesh(`cheek_spine_${tag}_${ci + 1}`, spGeo, matHorn));
            spGeo.dispose();
        }
    }

    // Dorsal cranial crest spines (4 graduated spikes for top_down & back_34 polish)
    for (let i = 0; i < 4; i++) {
        const u = 0.14 + i * 0.13;
        const pTop = evalCreatureHeadPoint(headSpec, u, 0, -0.010 * S);
        const hSpike = (0.056 - i * 0.009) * S;
        const tilt = (rand() - 0.5) * 0.04;
        const spGeo = makeTaperedTube([
            pTop,
            [pTop[0] + tilt * S, pTop[1] + hSpike, pTop[2] - hSpike * 0.62]
        ], [0.013 * S - i * 0.0015 * S, 0.003 * S], 7, 6);
        headOffset.add(makeMesh(`dorsal_crest_spike_${i + 1}`, spGeo, matHorn));
        spGeo.dispose();
    }

    // 4. Saddle-Hook Suspension Harness & Skinned Dangling Tassel
    if (hasSaddleHarness) {
        const ringY = L.hookBaseY;
        const ringZ = -0.015 * S;
        const crownRingPts = [];
        for (let i = 0; i < 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            crownRingPts.push([Math.cos(a) * L.rRing, ringY + Math.sin(a) * L.rRing, ringZ]);
        }
        const crownRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownRingPts, 0.007 * S, 18, 7, { closed: true }));
        animGroup.add(markNamedPart(makeMesh('saddle_crown_ring', crownRingGeo, matIron)));
        crownRingGeo.dispose();

        // Twin leather harness straps hugging left & right temples from collar to crown ring
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strapPts = [
                [sgn * L.rCollarTop * 0.94, L.collarH * 0.65, -0.010 * S],
                [sgn * (L.craniumW * 0.54 + 0.014 * S), L.headCenterY + 0.018 * S, -0.018 * S],
                [sgn * (L.craniumW * 0.44 + 0.012 * S), L.headCenterY + 0.095 * S, -0.016 * S],
                [sgn * L.rRing * 0.85, ringY - L.rRing * 0.35, ringZ]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 14, 6, { profile: 'strap', aspect: 0.45 });
            animGroup.add(makeMesh(`harness_cheek_strap_${tag}`, strapGeo, matLeather));
            strapGeo.dispose();
        }

        // Rear spine leather strap anchoring collar back to crown ring
        const rearStrapGeo = makeTaperedTube([
            [0, L.collarH * 0.62, -L.rCollarBot * 0.92],
            [0, L.headCenterY + 0.015 * S, -L.craniumW * 0.62],
            [0, ringY - L.rRing * 0.45, ringZ - 0.012 * S]
        ], 0.013 * S, 12, 6, { profile: 'strap', aspect: 0.45 });
        animGroup.add(makeMesh('harness_rear_strap', rearStrapGeo, matLeather));
        rearStrapGeo.dispose();

        // Braided hemp suspension loop linking crown ring to forged saddle S-hook
        const suspRopeGeo = makeTaperedTube([
            [0, ringY + L.rRing * 0.72, ringZ],
            [0, ringY + 0.056 * S, ringZ + 0.004 * S]
        ], [0.011 * S, 0.010 * S], 8, 7);
        animGroup.add(makeMesh('saddle_suspension_rope', suspRopeGeo, matRope));
        suspRopeGeo.dispose();

        // Forged iron saddle S-hook
        const hookPts = [
            [0, ringY + 0.044 * S, ringZ],
            [0, ringY + 0.072 * S, ringZ - 0.004 * S],
            [0, L.hookTopY - 0.020 * S, ringZ - 0.022 * S],
            [0, L.hookTopY, ringZ + 0.008 * S],
            [0, L.hookTopY - 0.028 * S, ringZ + 0.040 * S],
            [0, L.hookTopY - 0.054 * S, ringZ + 0.024 * S]
        ];
        const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.005 * S], 20, 8));
        animGroup.add(markNamedPart(makeMesh('forged_saddle_hook', hookGeo, matIron)));
        hookGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, ringY + 0.042 * S], [0.015 * S, ringY + 0.042 * S],
            [0.016 * S, ringY + 0.064 * S], [0, ringY + 0.064 * S]
        ], 10));
        const ferruleMesh = makeMesh('hook_brass_ferrule', ferruleGeo, matBrass);
        ferruleMesh.position.set(0, 0, ringZ);
        animGroup.add(ferruleMesh);
        ferruleGeo.dispose();

        // Asymmetric skinned hunter's charm tassel draping on left side (+X)
        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [L.rCollarBot * 0.94, 0.068 * S, 0.036 * S], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const tasselRig = makeSkinnedTube('hunter_charm_tassel', [
            [0, 0, 0],
            [0.018 * S, -0.016 * S, 0.008 * S],
            [0.024 * S, -0.036 * S, 0.012 * S],
            [0.022 * S, -0.052 * S, 0.010 * S]
        ], [0.006 * S, 0.005 * S, 0.007 * S, 0.012 * S], matRope, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 6
        });
        tasselRig.bones.forEach((b, bi) => {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-22, 22], z: [-22, 22] }
            });
            if (bi === tasselRig.bones.length - 1) {
                const beadGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
                const beadMesh = makeMesh('tassel_bone_charm', beadGeo, matHorn);
                beadMesh.position.set(...tasselRig.tipLocalPos);
                b.add(beadMesh);
                beadGeo.dispose();
            }
        });
    }

    // 5. Hunter's Guild Bounty Medallion Seal & Soul-Shard Gem (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, 0.050 * S, L.rCollarBot + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rGem * 1.24, -0.008 * S],
        [L.rGem * 1.15, 0.006 * S], [L.rGem * 0.85, 0.008 * S], [0, 0.004 * S]
    ], 12));
    const bezelMesh = makeMesh('bounty_gem_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const gemMesh = markNamedPart(makeMesh('bounty_soul_shard_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.88, 1.15, 0.65);
    gemMesh.position.set(0, 0, 0.006 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (hasBountySeal) {
        const sealDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.007 * S], [L.rSeal, -0.007 * S],
            [L.rSeal * 0.96, 0.007 * S], [0, 0.007 * S]
        ], 18));
        const sealDisc = markNamedPart(makeMesh('guild_bounty_medallion', sealDiscGeo, matBrass));
        sealDisc.position.set(L.rCollarBot * 0.68, 0.048 * S, L.rCollarBot * 0.78);
        sealDisc.rotation.set(Math.PI * 0.5, 0, -0.68);
        animGroup.add(sealDisc);
        sealDiscGeo.dispose();

        const decalDiam = L.rSeal * 2 * 0.86;
        mountSurfaceDecal('guild_bounty_seal_emblem', sealDisc, matSealDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.headCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    const jawHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    addSocket('mouth_fx', jawHost, [0, 0.01 * S, L.headLen * 0.42], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_trophy_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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