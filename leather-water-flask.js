// Asset: leather_water_flask | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ranger-grade stitched leather hip canteen with brass spout, cork tether, optional sling harness & feather tag.
export const meta = {
    id: 'leather_water_flask',
    name: 'Leather Water Flask',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_hydration'],
    sceneTags: ['flask', 'canteen', 'water', 'leather', 'ranger', 'survival', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        leatherTone: { type: 'select', group: 'style', default: 'saddle_brown', options: ['saddle_brown', 'ranger_olive', 'dark_chestnut'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        flaskShape: { type: 'select', group: 'proportion', default: 'classic', options: ['classic', 'wide_canteen', 'tall_gourd'] },
        hasSlingHarness: { type: 'boolean', group: 'structure', default: true },
        hasFeatherTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Canteen', values: { leatherTone: 'saddle_brown', accentColor: '', flaskShape: 'classic', hasSlingHarness: true, hasFeatherTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Pocket Flask', values: { leatherTone: 'dark_chestnut', accentColor: '', flaskShape: 'classic', hasSlingHarness: false, hasFeatherTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Expedition Canteen', values: { leatherTone: 'ranger_olive', accentColor: '', flaskShape: 'wide_canteen', hasSlingHarness: true, hasFeatherTag: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonwater Flask', values: { leatherTone: 'dark_chestnut', accentColor: '#00E5FF', flaskShape: 'tall_gourd', hasSlingHarness: true, hasFeatherTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Nomad Gourd', values: { leatherTone: 'ranger_olive', accentColor: '#FF9E2C', flaskShape: 'tall_gourd', hasSlingHarness: false, hasFeatherTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'camping_bedroll_pack', 'wooden_trail_signpost', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFeatherGeo,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const leatherTone = pick(options.leatherTone, ['saddle_brown', 'ranger_olive', 'dark_chestnut'], 'saddle_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const flaskShape = pick(options.flaskShape, ['classic', 'wide_canteen', 'tall_gourd'], 'classic');
    const hasSlingHarness = options.hasSlingHarness !== undefined ? Boolean(options.hasSlingHarness) : true;
    const hasFeatherTag = options.hasFeatherTag !== undefined ? Boolean(options.hasFeatherTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ leatherTone, accentColor, flaskShape, hasSlingHarness, hasFeatherTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'ranger_assassin'
    });

    const PALETTES = {
        saddle_brown: { leather: '#8C532B', dark: '#5A3318', brass: '#D4A24C', cork: '#B27E4C', cord: '#D9C49E', feather: '#3B8C5A', gem: '#2FC8E8' },
        ranger_olive: { leather: '#526842', dark: '#36462B', brass: '#C99A48', cork: '#A87646', cord: '#D6C7A3', feather: '#C93B4B', gem: '#42E3A8' },
        dark_chestnut: { leather: '#5E3824', dark: '#3A2115', brass: '#C49650', cork: '#9F6D3F', cord: '#CBB896', feather: '#2F6FD6', gem: '#00E5FF' }
    };
    const pal = PALETTES[leatherTone] || PALETTES.saddle_brown;
    const gemHex = resolveHex(accentColor, pal.gem);

    const shapeCfg = {
        classic: { rBelly: 0.148, bodyH: 0.275, neckH: 0.082, rNeck: 0.036, zFlat: 0.64 },
        wide_canteen: { rBelly: 0.168, bodyH: 0.255, neckH: 0.078, rNeck: 0.038, zFlat: 0.56 },
        tall_gourd: { rBelly: 0.132, bodyH: 0.325, neckH: 0.088, rNeck: 0.034, zFlat: 0.78 }
    }[flaskShape];

    const L = strictLayout({
        S,
        rBelly: shapeCfg.rBelly * S,
        bodyH: shapeCfg.bodyH * S,
        neckH: shapeCfg.neckH * S,
        rNeck: shapeCfg.rNeck * S,
        zFlat: shapeCfg.zFlat,
        rMed: 0.044 * S,
        medThick: 0.012 * S
    });

    const matLeather = makeMat('mat_flask_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matLeatherDark = makeMat('mat_flask_leather_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.76, metalness: 0.04, microKind: 'leather', aoMode: 'warm', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_flask_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCork = makeMat('mat_flask_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matCord = makeMat('mat_flask_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matFeather = makeMat('mat_flask_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matGem = makeMat('mat_flask_water_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_flask_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2414';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E5B962';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#C99A48';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E8C574';
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
            ctx.lineTo(cx + Math.cos(a + 0.35) * r * 0.18, cy + Math.sin(a + 0.35) * r * 0.18);
            ctx.lineTo(cx + Math.cos(a - 0.35) * r * 0.18, cy + Math.sin(a - 0.35) * r * 0.18);
            ctx.closePath();
            ctx.fill();
        }

        ctx.strokeStyle = '#7CE0F4';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.42, cy + r * 0.18);
        ctx.quadraticCurveTo(cx - r * 0.18, cy + r * 0.04, cx, cy + r * 0.18);
        ctx.quadraticCurveTo(cx + r * 0.18, cy + r * 0.32, cx + r * 0.42, cy + r * 0.18);
        ctx.stroke();
    }, { size: 512, roughness: 0.42, metalness: 0.25, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.leatherTone] || PALETTES.saddle_brown;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_flask_leather) matByName.mat_flask_leather.color.set(p.leather);
        if (matByName.mat_flask_leather_dark) matByName.mat_flask_leather_dark.color.set(p.dark);
        if (matByName.mat_flask_brass) matByName.mat_flask_brass.color.set(p.brass);
        if (matByName.mat_flask_cork) matByName.mat_flask_cork.color.set(p.cork);
        if (matByName.mat_flask_cord) matByName.mat_flask_cord.color.set(p.cord);
        if (matByName.mat_flask_feather) matByName.mat_flask_feather.color.set(p.feather);
        if (matByName.mat_flask_water_gem) {
            matByName.mat_flask_water_gem.color.set(g);
            setDayEmissive(matByName.mat_flask_water_gem, g, 0.18);
            setNightEmissive(matByName.mat_flask_water_gem, g, 1.45);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        if (flaskShape === 'tall_gourd') {
            const w = L.rBelly * (0.58 + 0.42 * Math.sin(u * Math.PI) - 0.24 * Math.exp(-Math.pow((u - 0.60) / 0.14, 2)));
            const topTaper = Math.pow(Math.max(0, (u - 0.80) / 0.20), 1.6);
            return w * (1 - topTaper) + (L.rNeck * 1.12) * topTaper;
        }
        const arch = Math.sin(Math.pow(u, 0.85) * Math.PI);
        const raw = L.rBelly * (0.64 + 0.36 * Math.pow(arch, 0.72)) * (1 - 0.18 * Math.pow(u, 3.0));
        const topTaper = Math.pow(Math.max(0, (u - 0.78) / 0.22), 1.5);
        return raw * (1 - topTaper) + (L.rNeck * 1.14) * topTaper;
    };

    const bodyPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        bodyPts.push([evalOuterR(y), y]);
    }
    bodyPts.push([0, L.bodyH]);
    const bodyGeo = makeLatheProfile(bodyPts, 24, [1, 1, L.zFlat]);
    animGroup.add(markNamedPart(makeMesh('flask_leather_body', bodyGeo, matLeather)));
    bodyGeo.dispose();

    const baseCupTopY = L.bodyH * 0.22;
    const baseCupPts = [[0, 0]];
    for (let i = 0; i <= 5; i++) {
        const y = (i / 5) * baseCupTopY;
        baseCupPts.push([evalOuterR(y) + 0.006 * S, y]);
    }
    baseCupPts.push([evalOuterR(baseCupTopY) - 0.004 * S, baseCupTopY]);
    baseCupPts.push([0, baseCupTopY * 0.85]);
    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseCupPts, 22, [1, 1, L.zFlat]));
    animGroup.add(markNamedPart(makeMesh('flask_base_cup', baseCupGeo, matLeatherDark)));
    baseCupGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const weltPts = [];
        for (let k = 0; k <= 10; k++) {
            const y = baseCupTopY * 0.85 + (k / 10) * (L.bodyH * 0.94 - baseCupTopY * 0.85);
            weltPts.push([sgn * (evalOuterR(y) + 0.004 * S), y, 0]);
        }
        const weltGeo = makeTaperedTube(weltPts, 0.0085 * S, 14, 8, { profile: 'd_trim', aspect: 1.25 });
        animGroup.add(makeMesh(`flask_side_welt_${side}`, weltGeo, matLeatherDark));
        weltGeo.dispose();

        const rivY = L.bodyH * 0.78;
        const rivGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        const riv = makeMesh(`flask_welt_rivet_${side}`, rivGeo, matBrass);
        riv.position.set(sgn * (evalOuterR(rivY) + 0.009 * S), rivY, 0);
        animGroup.add(riv);
        rivGeo.dispose();
    }

    const neckBaseY = L.bodyH - 0.016 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckBaseY], [L.rNeck * 1.46, neckBaseY], [L.rNeck * 1.52, neckBaseY + 0.018 * S],
        [L.rNeck * 1.38, neckBaseY + 0.036 * S], [L.rNeck * 1.12, neckBaseY + 0.042 * S], [0, neckBaseY + 0.042 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_neck_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const spoutTopY = L.bodyH + L.neckH;
    const spoutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, neckBaseY + 0.025 * S], [L.rNeck * 1.06, neckBaseY + 0.025 * S],
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.45], [L.rNeck * 1.12, spoutTopY - 0.014 * S],
        [L.rNeck * 1.28, spoutTopY - 0.004 * S], [L.rNeck * 1.24, spoutTopY + 0.006 * S],
        [L.rNeck * 0.84, spoutTopY + 0.006 * S], [L.rNeck * 0.84, neckBaseY + 0.035 * S], [0, neckBaseY + 0.035 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('flask_spout_neck', spoutGeo, matBrass)));
    spoutGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, spoutTopY - 0.010 * S], [L.rNeck * 1.32, spoutTopY - 0.005 * S],
        [L.rNeck * 1.32, spoutTopY + 0.007 * S], [L.rNeck * 0.95, spoutTopY + 0.009 * S]
    ], 16));
    animGroup.add(makeMesh('flask_spout_lip', lipRingGeo, matBrass));
    lipRingGeo.dispose();

    const corkBotY = spoutTopY - 0.022 * S;
    const corkTopY = spoutTopY + 0.048 * S;
    const corkGeo = makeLatheProfile([
        [0, corkBotY], [L.rNeck * 0.78, corkBotY], [L.rNeck * 0.96, spoutTopY + 0.018 * S],
        [L.rNeck * 1.06, corkTopY - 0.006 * S], [L.rNeck * 0.92, corkTopY], [0, corkTopY + 0.004 * S]
    ], 14);
    const corkMesh = markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork));
    corkMesh.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.004 * S], [L.rNeck * 0.86, corkTopY - 0.004 * S],
        [L.rNeck * 0.72, corkTopY + 0.012 * S], [0, corkTopY + 0.016 * S]
    ], 12));
    animGroup.add(makeMesh('flask_cork_cap', corkCapGeo, matBrass));
    corkCapGeo.dispose();

    const corkLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14);
    const corkLoop = makeMesh('flask_cork_loop', corkLoopGeo, matBrass);
    corkLoop.position.set(0, corkTopY + 0.022 * S, 0);
    animGroup.add(corkLoop);
    corkLoopGeo.dispose();

    const neckCordGeo = wrapRibbonOnSurface(L.rNeck * 1.12, L.bodyH + 0.016 * S, L.bodyH + 0.044 * S, {
        turns: 3, samples: 40, thickness: 0.007 * S, width: 0.0085 * S, embed: 0.002 * S, profile: 'round'
    });
    animGroup.add(makeMesh('flask_neck_cord_wrap', neckCordGeo, matCord));
    neckCordGeo.dispose();

    const tetherPts = [
        [0.010 * S, corkTopY + 0.020 * S, 0.003 * S],
        [L.rNeck * 1.48, corkTopY + 0.004 * S, 0.014 * S],
        [L.rNeck * 1.68, spoutTopY - 0.018 * S, 0.018 * S],
        [L.rNeck * 1.24, L.bodyH + 0.030 * S, 0.008 * S]
    ];
    const tetherGeo = makeTaperedTube(tetherPts, 0.0045 * S, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh('flask_cork_tether', tetherGeo, matCord));
    tetherGeo.dispose();

    const medY = L.bodyH * 0.50;
    const medZ = evalOuterR(medY) * L.zFlat + (hasSlingHarness ? 0.014 : 0.004) * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.medThick * 0.5], [L.rMed * 1.06, -L.medThick * 0.5],
        [L.rMed * 1.02, L.medThick * 0.25], [L.rMed * 0.90, L.medThick * 0.5], [0, L.medThick * 0.5]
    ], 20));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('flask_front_medallion_bezel', medGeo, matBrass));
    medMesh.position.set(0, medY, medZ);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('flask_front_emblem_decal', medMesh, matEmblem, [L.rMed * 1.64, L.rMed * 1.64], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gemGeo = new THREE.SphereGeometry(0.0135 * S, 12, 10);
    gemGeo.scale(0.85, 1.18, 0.65);
    const gemMesh = markNamedPart(makeMesh('flask_water_gem', gemGeo, matGem, false));
    gemMesh.position.set(0, medY - L.rMed * 0.96, medZ + 0.003 * S);
    animGroup.add(gemMesh);
    gemGeo.dispose();

    const backPatchY = L.bodyH * 0.50;
    const backPatchZ = -(evalOuterR(backPatchY) * L.zFlat + 0.002 * S);
    const backPatchGeo = makeRoundedBox(L.rBelly * 0.76, L.bodyH * 0.42, 0.014 * S, 0.006 * S, 2, 2.5);
    const backPatch = makeMesh('flask_back_patch', backPatchGeo, matLeatherDark);
    backPatch.position.set(0, backPatchY, backPatchZ);
    animGroup.add(backPatch);
    backPatchGeo.dispose();

    const backRivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const [ri, rx, ry] of [
        [1, -0.26, 0.14], [2, 0.26, 0.14], [3, -0.26, -0.14], [4, 0.26, -0.14]
    ]) {
        const br = makeMesh(`flask_back_rivet_${ri}`, backRivetGeo, matBrass);
        br.position.set(rx * L.rBelly, backPatchY + ry * L.bodyH, backPatchZ - 0.007 * S);
        animGroup.add(br);
    }
    backRivetGeo.dispose();

    if (hasSlingHarness) {
        const beltY = L.bodyH * 0.49;
        const beltH = 0.036 * S;
        const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [evalOuterR(beltY - beltH * 0.5) - 0.003 * S, beltY - beltH * 0.5],
            [evalOuterR(beltY - beltH * 0.5) + 0.009 * S, beltY - beltH * 0.45],
            [evalOuterR(beltY + beltH * 0.5) + 0.009 * S, beltY + beltH * 0.45],
            [evalOuterR(beltY + beltH * 0.5) - 0.003 * S, beltY + beltH * 0.5]
        ], 24, [1, 1, L.zFlat]));
        animGroup.add(markNamedPart(makeMesh('flask_belly_belt', beltGeo, matLeatherDark)));
        beltGeo.dispose();

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const angFront = Math.PI * 0.5 - sgn * 0.48;
            const angBack = -Math.PI * 0.5 + sgn * 0.48;
            for (const [faceTag, ang] of [['f', angFront], ['b', angBack]]) {
                const c = Math.cos(ang), s = Math.sin(ang);
                const strapPts = [];
                for (let k = 0; k <= 8; k++) {
                    const y = baseCupTopY * 0.78 + (k / 8) * (L.bodyH * 0.90 - baseCupTopY * 0.78);
                    const r = evalOuterR(y) + 0.0075 * S;
                    strapPts.push([c * r, y, s * r * L.zFlat]);
                }
                const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 12, 6, { profile: 'strap', aspect: 0.35 });
                animGroup.add(makeMesh(`flask_vert_strap_${side}_${faceTag}`, strapGeo, matLeatherDark));
                strapGeo.dispose();
            }

            const lugY = L.bodyH * 0.68;
            const lugX = sgn * (evalOuterR(lugY) + 0.010 * S);
            const lugMesh = makeMesh(`flask_lug_${side}`, makeRoundedBox(0.016 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.3), matLeatherDark);
            lugMesh.position.set(lugX, lugY, 0);
            animGroup.add(lugMesh);

            const ringGeo = new THREE.TorusGeometry(0.017 * S, 0.0042 * S, 8, 16);
            const dRing = makeMesh(`flask_side_dring_${side}`, ringGeo, matBrass);
            dRing.position.set(lugX + sgn * 0.014 * S, lugY, 0);
            dRing.rotation.y = Math.PI * 0.5;
            animGroup.add(dRing);
            ringGeo.dispose();
        }

        const lugY = L.bodyH * 0.68;
        const lugSpanX = evalOuterR(lugY) + 0.026 * S;
        const maxBackZ = -(L.rBelly * L.zFlat + 0.042 * S);
        const slingPts = [
            [lugSpanX, lugY, 0],
            [lugSpanX + 0.022 * S, lugY - 0.025 * S, maxBackZ * 0.55],
            [L.rBelly * 0.76, L.bodyH * 0.38, maxBackZ],
            [0, L.bodyH * 0.24, maxBackZ - 0.018 * S],
            [-L.rBelly * 0.76, L.bodyH * 0.38, maxBackZ],
            [-(lugSpanX + 0.022 * S), lugY - 0.025 * S, maxBackZ * 0.55],
            [-lugSpanX, lugY, 0]
        ];
        const slingGeo = makeTaperedTube(slingPts, 0.0125 * S, 20, 6, { profile: 'strap', aspect: 0.32 });
        animGroup.add(markNamedPart(makeMesh('flask_sling_strap', slingGeo, matLeather)));
        slingGeo.dispose();

        const buckAng = Math.PI * 0.5 + 0.52;
        const buckR = evalOuterR(beltY) + 0.013 * S;
        const buckle = makeMesh('flask_front_buckle', makeRoundedBox(0.028 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.3), matBrass);
        buckle.position.set(Math.cos(buckAng) * buckR, beltY, Math.sin(buckAng) * buckR * L.zFlat);
        buckle.rotation.y = -0.45;
        animGroup.add(buckle);

        const beltClip = makeMesh('flask_back_belt_clip', makeRoundedBox(0.032 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.3), matBrass);
        beltClip.position.set(0, backPatchY + 0.010 * S, backPatchZ - 0.012 * S);
        animGroup.add(beltClip);
    }

    if (hasFeatherTag) {
        const featherGeo = makeFeatherGeo(0.118 * S, 0.034 * S, 0.005 * S, {
            segL: 6, ringPts: 6, droop: 0.016 * S, side: 'r', style: 'avian_organic'
        });
        const featherMesh = markNamedPart(makeMesh('flask_ranger_feather', featherGeo, matFeather));
        featherMesh.position.set(-L.rNeck * 1.18, L.bodyH + 0.028 * S, 0.010 * S);
        featherMesh.rotation.set(-0.92, -0.58, 0.52);
        animGroup.add(featherMesh);
        featherGeo.dispose();

        const quillBeadGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0065 * S, 0.016 * S, 8);
        const quillBead = makeMesh('flask_feather_quill', quillBeadGeo, matBrass);
        quillBead.position.set(-L.rNeck * 1.18, L.bodyH + 0.030 * S, 0.012 * S);
        quillBead.rotation.set(0.35, 0, 0.55);
        animGroup.add(quillBead);
        quillBeadGeo.dispose();

        const tagYTop = L.bodyH * 0.74;
        const tagYBot = L.bodyH * 0.48;
        let maxRAlongTag = 0;
        for (let k = 0; k <= 6; k++) {
            const y = tagYBot + (k / 6) * (tagYTop - tagYBot);
            maxRAlongTag = Math.max(maxRAlongTag, evalOuterR(y));
        }
        const tagAng = Math.PI * 0.5 - 0.74;
        const tagClearR = maxRAlongTag + 0.016 * S;
        const tagX = Math.cos(tagAng) * tagClearR;
        const tagZ = Math.sin(tagAng) * tagClearR * L.zFlat + 0.012 * S;

        const tagCordPts = [
            [L.rNeck * 1.05, L.bodyH + 0.024 * S, L.rNeck * 0.65],
            [tagX * 0.78, L.bodyH * 0.86, tagZ * 0.85],
            [tagX, tagYTop, tagZ]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0038 * S, 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('flask_tag_cord', tagCordGeo, matCord));
        tagCordGeo.dispose();

        const tagMesh = markNamedPart(makeMesh('flask_leather_tag', makeRoundedBox(0.040 * S, 0.056 * S, 0.009 * S, 0.004 * S, 1, 2.4), matLeatherDark));
        tagMesh.position.set(tagX, (tagYTop + tagYBot) * 0.5, tagZ);
        tagMesh.rotation.set(-0.08, 0.62, 0.06);
        animGroup.add(tagMesh);

        const eyeletGeo = new THREE.TorusGeometry(0.0065 * S, 0.0022 * S, 6, 10);
        const eyelet = makeMesh('flask_tag_eyelet', eyeletGeo, matBrass);
        eyelet.position.set(tagX, tagYTop - 0.008 * S, tagZ + 0.002 * S);
        eyelet.rotation.y = 0.62;
        animGroup.add(eyelet);
        eyeletGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flask_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}