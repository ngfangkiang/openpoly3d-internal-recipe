// Asset: royal_gold_cup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi royal gold trophy chalice with stepped wood plinth, brass nameplate, optional scroll handles & crown lid.
// Supports 3 gold finishes, custom gem accent, bowl height/scale proportions, and localized night-mode jewel glow.

export const meta = {
    id: 'royal_gold_cup',
    name: 'Royal Gold Cup',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award', 'treasure_relic'],
    sceneTags: ['gold', 'cup', 'trophy', 'chalice', 'goblet', 'loot', 'pickup', 'royal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_gold', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.20, step: 0.05 },
        hasHandles: { type: 'boolean', group: 'structure', default: true },
        hasCrownLid: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Champion Cup', values: { finish: 'royal_gold', accentColor: '', bowlHeight: 1.0, hasHandles: true, hasCrownLid: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Banquet Goblet', values: { finish: 'champagne_gold', accentColor: '', bowlHeight: 0.84, hasHandles: false, hasCrownLid: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Sovereign Crowned Chalice', values: { finish: 'royal_gold', accentColor: '#FF3B6B', bowlHeight: 1.18, hasHandles: true, hasCrownLid: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Relic Cup', values: { finish: 'royal_gold', accentColor: '#FF9E2C', bowlHeight: 1.05, hasHandles: true, hasCrownLid: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose-Gold Crowned Urn', values: { finish: 'rose_gold', accentColor: '#2F6FD6', bowlHeight: 0.95, hasHandles: false, hasCrownLid: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'royal_crown_tiara', 'ornate_trophy_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['royal_gold', 'rose_gold', 'champagne_gold'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlHeight = clamp(options.bowlHeight, 0.82, 1.20, 1.0);
    const hasHandles = options.hasHandles !== undefined ? Boolean(options.hasHandles) : true;
    const hasCrownLid = options.hasCrownLid !== undefined ? Boolean(options.hasCrownLid) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, bowlHeight, hasHandles, hasCrownLid, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'legendary'
    });

    const PALETTES = {
        royal_gold: { gold: '#E2B24A', trim: '#C68F32', gem: '#D92B4B', wood: '#54331E', velvet: '#8E1F31', nectar: '#F2A93B' },
        rose_gold: { gold: '#E09F87', trim: '#B87660', gem: '#2F6FD6', wood: '#482D24', velvet: '#274C8A', nectar: '#E68369' },
        champagne_gold: { gold: '#E5CFA0', trim: '#BBA372', gem: '#3B8C5A', wood: '#624229', velvet: '#275E42', nectar: '#DFC07A' }
    };
    const pal = PALETTES[finish] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const footH = 0.016 * S;
    const plinthH = 0.068 * S;
    const plinthBotY = footH - 0.006 * S;
    const plinthTopY = plinthBotY + plinthH;
    const footBaseY = plinthTopY + 0.008 * S;
    const stemH = 0.124 * S;
    const stemTopY = footBaseY + stemH;
    const bowlBaseY = stemTopY - 0.010 * S;
    const bowlH = 0.186 * S * bowlHeight;
    const bowlTopY = bowlBaseY + bowlH;

    const L = strictLayout({
        S,
        bowlHeight,
        footH,
        plinthW: 0.212 * S,
        plinthD: 0.212 * S,
        plinthH,
        plinthBotY,
        plinthTopY,
        rPlinthCollar: 0.088 * S,
        footBaseY,
        rFootBase: 0.082 * S,
        rStemMin: 0.024 * S,
        rKnop: 0.044 * S,
        knopY: footBaseY + stemH * 0.52,
        stemH,
        stemTopY,
        bowlBaseY,
        bowlH,
        bowlTopY,
        rBowlBot: 0.042 * S,
        rBowlBelly: 0.104 * S,
        rBowlNeck: 0.090 * S,
        rBowlRim: 0.118 * S,
        wallT: 0.014 * S
    });

    const matGold = makeMat('mat_cup_gold', 'primary_surface', {
        color: pal.gold, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92,
        aoMode: 'warm', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_cup_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
        aoMode: 'warm'
    });
    const matWood = makeMat('mat_cup_plinth', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_cup_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matNectar = makeMat('mat_cup_nectar', 'secondary_trim', {
        color: pal.nectar, roughness: 0.14, metalness: 0.28, hdrMetalness: 0.45,
        emissive: pal.nectar, emissiveIntensity: nightMode ? 0.45 : 0.08,
        dayEmissive: pal.nectar, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.nectar, nightEmissiveIntensity: 0.45
    });
    const matGem = makeMat('mat_cup_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cup_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#F5D68B');
        grad.addColorStop(0.5, '#D4A24C');
        grad.addColorStop(1, '#A87628');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#5C3A14';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.fillStyle = '#4A2C0E';
        ctx.beginPath();
        ctx.moveTo(w * 0.44, 52);
        ctx.lineTo(w * 0.46, 30);
        ctx.lineTo(w * 0.50, 44);
        ctx.lineTo(w * 0.54, 30);
        ctx.lineTo(w * 0.56, 52);
        ctx.closePath();
        ctx.fill();

        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHAMPION', w * 0.5, h * 0.62, w * 0.80);

        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('ROYAL GOLD CUP', w * 0.5, h * 0.83, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cup_gold) matByName.mat_cup_gold.color.set(p.gold);
        if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
        if (matByName.mat_cup_plinth) matByName.mat_cup_plinth.color.set(p.wood);
        if (matByName.mat_cup_velvet) matByName.mat_cup_velvet.color.set(p.velvet);
        if (matByName.mat_cup_nectar) {
            matByName.mat_cup_nectar.color.set(p.nectar);
            setDayEmissive(matByName.mat_cup_nectar, p.nectar, 0.08);
            setNightEmissive(matByName.mat_cup_nectar, p.nectar, 0.45);
        }
        if (matByName.mat_cup_gem) {
            matByName.mat_cup_gem.color.set(g);
            setDayEmissive(matByName.mat_cup_gem, g, 0.16);
            setNightEmissive(matByName.mat_cup_gem, g, 1.35);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBaseY) / L.bowlH));
        if (u < 0.38) {
            const t = u / 0.38;
            return L.rBowlBot + (L.rBowlBelly - L.rBowlBot) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.76) {
            const t = (u - 0.38) / 0.38;
            return L.rBowlBelly + (L.rBowlNeck - L.rBowlBelly) * (0.5 - 0.5 * Math.cos(t * Math.PI));
        }
        const t = (u - 0.76) / 0.24;
        return L.rBowlNeck + (L.rBowlRim - L.rBowlNeck) * (t * t);
    };

    // 1. Stepped Wood Plinth + Corner Bun Feet + Velvet Band + Nameplate
    const bunGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, L.footH * 0.55], [0.016 * S, L.footH], [0, L.footH]
    ], 12));
    const footOff = L.plinthW * 0.36;
    let footIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bun = makeMesh(`cup_plinth_foot_${footIdx++}`, bunGeo, matTrim);
            bun.position.set(sx * footOff, 0, sz * footOff);
            animGroup.add(bun);
        }
    }
    bunGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, 2.35, 0.92));
    const plinthMesh = markNamedPart(makeMesh('cup_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetGeo = makeRoundedBox(L.plinthW + 0.012 * S, 0.014 * S, L.plinthD + 0.012 * S, 0.006 * S, 2, 2.4);
    const velvetMesh = makeMesh('cup_plinth_velvet_band', velvetGeo, matVelvet);
    velvetMesh.position.set(0, L.plinthBotY + L.plinthH * 0.22, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('cup_nameplate_frame', plaqueGeo, matTrim));
    plaqueMesh.position.set(0, L.plinthBotY + L.plinthH * 0.58, L.plinthD * 0.5 + 0.003 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('cup_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.104 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY - 0.008 * S],
        [L.rPlinthCollar, L.plinthTopY - 0.008 * S],
        [L.rPlinthCollar * 0.98, L.plinthTopY + 0.012 * S],
        [L.rPlinthCollar * 0.86, L.plinthTopY + 0.018 * S],
        [0, L.plinthTopY + 0.018 * S]
    ], 24));
    animGroup.add(makeMesh('cup_plinth_trim_ring', collarGeo, matTrim));
    collarGeo.dispose();

    // 2. Flared Gilded Foot & Baluster Stem with Knop
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footBaseY],
        [L.rFootBase, L.footBaseY],
        [L.rFootBase * 0.96, L.footBaseY + 0.016 * S],
        [L.rFootBase * 0.72, L.footBaseY + 0.034 * S],
        [L.rStemMin * 1.18, L.footBaseY + 0.048 * S],
        [0, L.footBaseY + 0.048 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('cup_foot_dome', footGeo, matGold)));
    footGeo.dispose();

    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footBaseY + 0.040 * S],
        [L.rStemMin * 1.10, L.footBaseY + 0.040 * S],
        [L.rStemMin, L.footBaseY + 0.052 * S],
        [L.rKnop, L.knopY],
        [L.rStemMin * 0.96, L.stemTopY - 0.028 * S],
        [L.rBowlBot * 1.05, L.stemTopY],
        [0, L.stemTopY]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cup_stem_shaft', stemGeo, matGold)));
    stemGeo.dispose();

    const knopRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rKnop * 0.88, L.knopY - 0.010 * S],
        [L.rKnop * 1.12, L.knopY - 0.006 * S],
        [L.rKnop * 1.15, L.knopY],
        [L.rKnop * 1.12, L.knopY + 0.006 * S],
        [L.rKnop * 0.88, L.knopY + 0.010 * S]
    ], 20));
    animGroup.add(makeMesh('cup_stem_knop_ring', knopRingGeo, matTrim));
    knopRingGeo.dispose();

    // 3. Double-Walled Watertight Chalice Bowl + Rolled Lip + Waist Belt + Inner Nectar
    const bowlPts = [[0, L.bowlBaseY]];
    const bowlSamples = 14;
    for (let i = 0; i <= bowlSamples; i++) {
        const y = L.bowlBaseY + (i / bowlSamples) * L.bowlH;
        bowlPts.push([evalBowlOuterR(y), y]);
    }
    for (let i = bowlSamples; i >= 2; i--) {
        const y = L.bowlBaseY + (i / bowlSamples) * L.bowlH;
        bowlPts.push([Math.max(0.012 * S, evalBowlOuterR(y) - L.wallT), y]);
    }
    bowlPts.push([0, L.bowlBaseY + (2 / bowlSamples) * L.bowlH]);

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, 28));
    animGroup.add(markNamedPart(makeMesh('cup_bowl_body', bowlGeo, matGold)));
    bowlGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlRim - L.wallT * 1.05, L.bowlTopY - 0.008 * S],
        [L.rBowlRim + 0.008 * S, L.bowlTopY - 0.006 * S],
        [L.rBowlRim + 0.010 * S, L.bowlTopY + 0.006 * S],
        [L.rBowlRim - L.wallT * 0.55, L.bowlTopY + 0.009 * S],
        [L.rBowlRim - L.wallT * 1.05, L.bowlTopY + 0.004 * S]
    ], 28));
    animGroup.add(makeMesh('cup_bowl_lip_molding', lipGeo, matTrim));
    lipGeo.dispose();

    const waistY = L.bowlBaseY + L.bowlH * 0.28;
    const rWaist = evalBowlOuterR(waistY);
    const waistBeltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rWaist - 0.006 * S, waistY - 0.011 * S],
        [rWaist + 0.007 * S, waistY - 0.008 * S],
        [rWaist + 0.009 * S, waistY],
        [rWaist + 0.007 * S, waistY + 0.008 * S],
        [rWaist - 0.006 * S, waistY + 0.011 * S]
    ], 24));
    animGroup.add(makeMesh('cup_waist_belt', waistBeltGeo, matTrim));
    waistBeltGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`cup_waist_stud_${i + 1}`, studGeo, matGold);
        stud.position.set(Math.cos(ang) * (rWaist + 0.009 * S), waistY, Math.sin(ang) * (rWaist + 0.009 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const nectarTopY = L.bowlBaseY + L.bowlH * 0.64;
    const nectarFloorY = L.bowlBaseY + L.bowlH * 0.16;
    const rNectarTop = evalBowlOuterR(nectarTopY) - L.wallT * 0.78;
    const rNectarBot = Math.max(0.024 * S, evalBowlOuterR(nectarFloorY) - L.wallT * 0.82);
    const nectarGeo = makeLatheProfile([
        [0, nectarFloorY],
        [rNectarBot, nectarFloorY],
        [rNectarTop, nectarTopY],
        [rNectarTop * 0.70, nectarTopY - 0.003 * S],
        [0, nectarTopY - 0.002 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('cup_inner_nectar', nectarGeo, matNectar, false)));
    nectarGeo.dispose();

    // 4. Front Hero Medallion + Core Pivot Gem & Back Filigree Boss (4-View Polish)
    const medY = L.bowlBaseY + L.bowlH * 0.52;
    const rMed = evalBowlOuterR(medY);

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.020 * S, 0.014 * S, 2, 2.5));
    const frontBezel = markNamedPart(makeMesh('cup_front_bezel', bezelGeo, matTrim));
    frontBezel.position.set(0, medY, rMed + 0.002 * S);
    animGroup.add(frontBezel);

    const backBezel = makeMesh('cup_back_medallion', bezelGeo, matTrim);
    backBezel.position.set(0, medY, -(rMed + 0.002 * S));
    animGroup.add(backBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, medY, rMed + 0.012 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });
    const gemRaw = new THREE.OctahedronGeometry(0.020 * S, 0);
    gemRaw.scale(0.86, 1.18, 0.56);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.14);
    corePivot.add(markNamedPart(makeMesh('cup_front_gem', gemGeo, matGem)));

    const backGem = makeMesh('cup_back_gem', gemGeo, matGem);
    backGem.position.set(0, medY, -(rMed + 0.012 * S));
    backGem.scale.setScalar(0.80);
    animGroup.add(backGem);
    gemGeo.dispose();

    // 5. Optional Twin Sculpted Scroll Handles
    if (hasHandles) {
        const yTop = L.bowlBaseY + L.bowlH * 0.84;
        const yBot = L.bowlBaseY + L.bowlH * 0.22;
        const rTop = evalBowlOuterR(yTop);
        const rBot = evalBowlOuterR(yBot);
        const bossGeo = bakeConvexEdgeHighlight(new THREE.SphereGeometry(0.015 * S, 10, 8));

        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const pts = [
                [sgn * (rTop - 0.012 * S), yTop, 0],
                [sgn * (rTop + 0.036 * S), yTop + 0.018 * S, 0],
                [sgn * (L.rBowlRim + 0.056 * S), L.bowlBaseY + L.bowlH * 0.74, 0],
                [sgn * (L.rBowlBelly + 0.048 * S), L.bowlBaseY + L.bowlH * 0.44, 0],
                [sgn * (rBot + 0.026 * S), yBot - 0.006 * S, 0],
                [sgn * (rBot - 0.012 * S), yBot + 0.004 * S, 0]
            ];
            const radii = [0.012 * S, 0.015 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S];
            const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, 18, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }));
            animGroup.add(markNamedPart(makeMesh(`cup_handle_${tag}`, handleGeo, matGold)));
            handleGeo.dispose();

            const topBoss = makeMesh(`cup_handle_boss_top_${tag}`, bossGeo, matTrim);
            topBoss.position.set(sgn * (rTop + 0.002 * S), yTop, 0);
            topBoss.scale.set(0.65, 1.0, 1.0);
            animGroup.add(topBoss);

            const botBoss = makeMesh(`cup_handle_boss_bot_${tag}`, bossGeo, matTrim);
            botBoss.position.set(sgn * (rBot + 0.002 * S), yBot + 0.004 * S, 0);
            botBoss.scale.set(0.65, 0.90, 0.90);
            animGroup.add(botBoss);
        }
        bossGeo.dispose();
    }

    // 6. Optional Regal Crown Lid
    if (hasCrownLid) {
        const lidBaseY = L.bowlTopY - 0.004 * S;
        const lidH = 0.072 * S;
        const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, lidBaseY],
            [L.rBowlRim - L.wallT * 0.9, lidBaseY],
            [L.rBowlRim + 0.004 * S, lidBaseY + 0.014 * S],
            [L.rBowlRim * 0.78, lidBaseY + lidH * 0.56],
            [L.rBowlRim * 0.36, lidBaseY + lidH * 0.92],
            [0, lidBaseY + lidH]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('cup_crown_lid_dome', lidDomeGeo, matGold)));
        lidDomeGeo.dispose();

        const lidBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBowlRim * 0.90, lidBaseY + 0.008 * S],
            [L.rBowlRim + 0.008 * S, lidBaseY + 0.012 * S],
            [L.rBowlRim + 0.008 * S, lidBaseY + 0.024 * S],
            [L.rBowlRim * 0.88, lidBaseY + 0.026 * S]
        ], 24));
        animGroup.add(makeMesh('cup_crown_rim_band', lidBandGeo, matTrim));
        lidBandGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.006 * S, 0.026 * S], [0.009 * S, 0.032 * S], [0, 0.038 * S]
        ], 8));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const rSpire = L.rBowlRim * 0.78;
            const spire = makeMesh(`cup_crown_spire_${i + 1}`, spireGeo, matTrim);
            spire.position.set(Math.cos(ang) * rSpire, lidBaseY + 0.022 * S, Math.sin(ang) * rSpire);
            animGroup.add(spire);
        }
        spireGeo.dispose();

        const finialStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, lidBaseY + lidH - 0.006 * S],
            [0.022 * S, lidBaseY + lidH - 0.006 * S],
            [0.010 * S, lidBaseY + lidH + 0.014 * S],
            [0.016 * S, lidBaseY + lidH + 0.024 * S],
            [0, lidBaseY + lidH + 0.026 * S]
        ], 14));
        animGroup.add(makeMesh('cup_crown_finial_stem', finialStemGeo, matTrim));
        finialStemGeo.dispose();

        const finialOrbRaw = new THREE.OctahedronGeometry(0.022 * S, 1);
        const finialOrbGeo = bakeConvexEdgeHighlight(makeFaceted(finialOrbRaw), 0.14);
        const finialOrb = markNamedPart(makeMesh('cup_crown_finial_orb', finialOrbGeo, matGem));
        finialOrb.position.set(0, lidBaseY + lidH + 0.038 * S, 0);
        animGroup.add(finialOrb);
        finialOrbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, (L.bowlBaseY + L.bowlTopY) * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gold_cup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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