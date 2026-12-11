// Asset: racing_cup_trophy | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Grand Prix championship chalice on a stepped mahogany plinth with racing tire knop, swept aerodynamic handles, and optional laurel crown & checkered flags.

export const meta = {
    id: 'racing_cup_trophy',
    name: 'Grand Prix Racing Cup Trophy',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award'],
    sceneTags: ['racing', 'trophy', 'cup', 'award', 'championship', 'grand_prix', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'gold', options: ['bronze', 'silver', 'gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasCrownAndLaurel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gold Grand Prix Cup',
            values: { tier: 'gold', accentColor: '', cupHeight: 1.0, hasCrownAndLaurel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bronze Cup',
            values: { tier: 'bronze', accentColor: '', cupHeight: 0.82, hasCrownAndLaurel: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'World Champion Grand Cup',
            values: { tier: 'gold', accentColor: '#FF3B6B', cupHeight: 1.24, hasCrownAndLaurel: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Neon Night Circuit Cup',
            values: { tier: 'silver', accentColor: '#00E5FF', cupHeight: 1.06, hasCrownAndLaurel: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sleek Silver Sprint Cup',
            values: { tier: 'silver', accentColor: '#2F6FD6', cupHeight: 1.12, hasCrownAndLaurel: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['checkered_finish_arch', 'turbo_nitro_canister', 'podium_victory_stage', 'racing_helmet_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['bronze', 'silver', 'gold'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.82, 1.24, 1.0);
    const hasCrownAndLaurel = options.hasCrownAndLaurel !== undefined ? Boolean(options.hasCrownAndLaurel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, cupHeight, hasCrownAndLaurel, nightMode, scale: S });

    const rarityMap = { bronze: 'rare', silver: 'epic', gold: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[tier] || 'legendary'
    });

    const PALETTES = {
        bronze: { metal: '#C67D4B', trim: '#E0A46C', accent: '#C93B4B', gem: '#FF9E2C', wood: '#5A3A22' },
        silver: { metal: '#C4CFD9', trim: '#E2E9F0', accent: '#2F6FD6', gem: '#00E5FF', wood: '#3D3532' },
        gold: { metal: '#E6B84C', trim: '#F6D87E', accent: '#C93B4B', gem: '#FF9E2C', wood: '#4A2C1A' }
    };
    const pal = PALETTES[tier] || PALETTES.gold;
    const accentHex = resolveHex(accentColor, pal.accent);
    const gemHex = resolveHex(accentColor, pal.gem);

    const baseFootH = 0.036 * S;
    const tierH = 0.078 * S;
    const collarH = 0.020 * S;
    const plinthTopY = baseFootH + tierH + collarH;
    const stemH = 0.115 * S * (0.75 + 0.25 * cupHeight);
    const cupBotY = plinthTopY + stemH;
    const bowlH = 0.215 * S * cupHeight;
    const cupTopY = cupBotY + bowlH;
    const cupMidY = cupBotY + bowlH * 0.50;
    const cupInnerBotY = cupBotY + bowlH * 0.20;
    const coreY = cupTopY + 0.044 * S;

    const L = strictLayout({
        S,
        cupHeight,
        baseW: 0.216 * S,
        baseD: 0.216 * S,
        baseFootH,
        tierW: 0.178 * S,
        tierD: 0.178 * S,
        tierH,
        collarW: 0.152 * S,
        collarD: 0.152 * S,
        collarH,
        plinthTopY,
        stemH,
        knopY: plinthTopY + stemH * 0.48,
        rStemFoot: 0.062 * S,
        rStemWaist: 0.024 * S,
        rKnop: 0.046 * S,
        rCupBot: 0.042 * S,
        rCupBelly: 0.106 * S,
        rCupLip: 0.118 * S,
        cupBotY,
        bowlH,
        cupMidY,
        cupTopY,
        cupInnerBotY,
        rCore: 0.032 * S,
        coreY
    });

    const matMetal = makeMat('mat_trophy_metal', 'primary_surface', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_trophy_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matRubber = makeMat('mat_tire_rubber', 'secondary_trim', {
        color: '#2B3038',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matAccent = makeMat('mat_cloth_accent', 'cloth_accent', {
        color: accentHex,
        roughness: 0.58,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_core_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241B14';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F6D87E';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        const sq = 16;
        for (let i = 0; i < 6; i++) {
            for (let r = 0; r < 2; r++) {
                ctx.fillStyle = (i + r) % 2 === 0 ? '#FFF6E5' : '#241B14';
                ctx.fillRect(34 + i * sq, 34 + r * sq, sq, sq);
                ctx.fillRect(w - 34 - (i + 1) * sq, 34 + r * sq, sq, sq);
            }
        }
        ctx.fillStyle = '#F6D87E';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1ST PLACE', w * 0.5, h * 0.42, w - 90);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('GRAND PRIX', w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.42, transparent: true, alphaTest: 0.15 });

    const matMedallionDecal = makeCanvasDecal('mat_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1E232B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.clip();
        const cell = w / 8;
        for (let gx = 0; gx < 8; gx++) {
            for (let gy = 0; gy < 8; gy++) {
                ctx.fillStyle = (gx + gy) % 2 === 0 ? '#FFF6E5' : '#242933';
                ctx.fillRect(gx * cell, gy * cell, cell, cell);
            }
        }
        ctx.restore();
        ctx.strokeStyle = '#F6D87E';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1', cx, cy + 4, r * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.25, transparent: true, alphaTest: 0.15 });

    const matFlagDecal = makeCanvasDecal('mat_flag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 6;
        const rows = 4;
        const cw = w / cols;
        const ch = h / rows;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                ctx.fillStyle = (c + r) % 2 === 0 ? '#FFF6E5' : '#242933';
                ctx.fillRect(c * cw, r * ch, cw + 1, ch + 1);
            }
        }
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 10;
        ctx.strokeRect(5, 5, w - 10, h - 10);
    }, { width: 256, height: 192, roughness: 0.62, metalness: 0.06, doubleSide: true, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.gold;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_cloth_accent) matByName.mat_cloth_accent.color.set(aHex);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(gHex);
            setDayEmissive(matByName.mat_core_gem, gHex, 0.35);
            setNightEmissive(matByName.mat_core_gem, gHex, 1.45);
        }
    });

    const evalCupR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBotY) / L.bowlH));
        if (u < 0.20) {
            const t = u / 0.20;
            return L.rCupBot + (L.rCupBelly * 0.78 - L.rCupBot) * Math.sin(t * Math.PI * 0.5);
        }
        if (u < 0.68) {
            const t = (u - 0.20) / 0.48;
            return L.rCupBelly * (0.78 + 0.22 * Math.sin(t * Math.PI * 0.5));
        }
        const t = (u - 0.68) / 0.32;
        return L.rCupBelly + (L.rCupLip - L.rCupBelly) * (t * t);
    };

    // 1. Stepped Mahogany Pedestal Plinth + Brass Trim + Front/Back Plaques
    const footGeo = makeRoundedBox(L.baseW, L.baseFootH, L.baseD, 0.008 * S, 2, 2.4, 0.94);
    const footMesh = markNamedPart(makeMesh('plinth_foot', footGeo, matWood));
    footMesh.position.set(0, L.baseFootH * 0.5, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const tierGeo = makeRoundedBox(L.tierW, L.tierH + 0.006 * S, L.tierD, 0.007 * S, 2, 2.35, 0.92);
    const tierMesh = markNamedPart(makeMesh('plinth_tier', tierGeo, matWood));
    tierMesh.position.set(0, L.baseFootH + L.tierH * 0.5 - 0.003 * S, 0);
    animGroup.add(tierMesh);
    tierGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH + 0.006 * S, L.collarD, 0.006 * S, 2, 2.4, 0.95));
    const collarMesh = markNamedPart(makeMesh('plinth_trim_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.baseFootH + L.tierH + L.collarH * 0.5 - 0.003 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const frontPlaqueW = L.tierW * 0.76;
    const frontPlaqueH = L.tierH * 0.66;
    const frontPlaqueD = 0.012 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontPlaqueW, frontPlaqueH, frontPlaqueD, 0.003 * S, 1, 2.3));
    const frontPlaque = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matTrim));
    frontPlaque.position.set(0, L.baseFootH + L.tierH * 0.50, L.tierD * 0.47 + frontPlaqueD * 0.42);
    animGroup.add(frontPlaque);

    mountSurfaceDecal('plinth_front_decal', frontPlaque, matPlaqueDecal, [frontPlaqueW * 0.90, frontPlaqueH * 0.86], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const backPlaque = makeMesh('plinth_back_plaque', plaqueGeo, matTrim);
    backPlaque.position.set(0, L.baseFootH + L.tierH * 0.50, -(L.tierD * 0.47 + frontPlaqueD * 0.42));
    animGroup.add(backPlaque);
    plaqueGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const rivetOffsets = [
        [-frontPlaqueW * 0.42, frontPlaqueH * 0.36],
        [frontPlaqueW * 0.42, frontPlaqueH * 0.36],
        [-frontPlaqueW * 0.42, -frontPlaqueH * 0.36],
        [frontPlaqueW * 0.42, -frontPlaqueH * 0.36]
    ];
    for (let i = 0; i < rivetOffsets.length; i++) {
        const [rx, ry] = rivetOffsets[i];
        const rf = makeMesh(`plaque_front_rivet_${i + 1}`, rivetGeo, matMetal);
        rf.position.set(rx, frontPlaque.position.y + ry, frontPlaque.position.z + frontPlaqueD * 0.46);
        animGroup.add(rf);
        if (i < 2) {
            const rb = makeMesh(`plaque_back_rivet_${i + 1}`, rivetGeo, matMetal);
            rb.position.set(rx, backPlaque.position.y + ry, backPlaque.position.z - frontPlaqueD * 0.46);
            animGroup.add(rb);
        }
    }
    rivetGeo.dispose();

    // 2. Turned Fluted Stem & Racing Tire Knop
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY - 0.008 * S],
        [L.rStemFoot, L.plinthTopY - 0.008 * S],
        [L.rStemFoot * 0.94, L.plinthTopY + 0.014 * S],
        [L.rStemFoot * 0.62, L.plinthTopY + 0.032 * S],
        [L.rStemWaist * 1.15, L.plinthTopY + L.stemH * 0.34],
        [L.rKnop * 0.88, L.knopY - 0.016 * S],
        [L.rKnop * 0.88, L.knopY + 0.016 * S],
        [L.rStemWaist, L.plinthTopY + L.stemH * 0.72],
        [L.rCupBot * 1.16, L.cupBotY + 0.008 * S],
        [0, L.cupBotY + 0.008 * S]
    ], 18));
    const stemMesh = markNamedPart(makeMesh('trophy_stem', stemGeo, matMetal));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const tireGeo = makeLatheProfile([
        [0, L.knopY - 0.016 * S],
        [L.rKnop * 1.08, L.knopY - 0.016 * S],
        [L.rKnop * 1.24, L.knopY - 0.009 * S],
        [L.rKnop * 1.24, L.knopY + 0.009 * S],
        [L.rKnop * 1.08, L.knopY + 0.016 * S],
        [0, L.knopY + 0.016 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('stem_racing_tire', tireGeo, matRubber)));
    tireGeo.dispose();

    const stripeGeo = makeLatheProfile([
        [L.rKnop * 1.20, L.knopY - 0.0035 * S],
        [L.rKnop * 1.29, L.knopY - 0.0035 * S],
        [L.rKnop * 1.29, L.knopY + 0.0035 * S],
        [L.rKnop * 1.20, L.knopY + 0.0035 * S]
    ], 18);
    animGroup.add(makeMesh('stem_tire_stripe', stripeGeo, matAccent));
    stripeGeo.dispose();

    // 3. Watertight Double-Walled Hero Chalice Bowl
    const cupPts = [[0, L.cupBotY - 0.006 * S]];
    const bowlSteps = 10;
    for (let i = 0; i <= bowlSteps; i++) {
        const y = L.cupBotY + (i / bowlSteps) * L.bowlH;
        cupPts.push([evalCupR(y), y]);
    }
    cupPts.push(
        [L.rCupLip * 1.06, L.cupTopY + 0.010 * S],
        [L.rCupLip * 0.96, L.cupTopY + 0.016 * S],
        [L.rCupLip * 0.85, L.cupTopY + 0.006 * S],
        [L.rCupBelly * 0.82, L.cupMidY],
        [L.rCupBot * 0.92, L.cupInnerBotY],
        [0, L.cupInnerBotY]
    );
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 22));
    const cupMesh = markNamedPart(makeMesh('trophy_cup_bowl', cupGeo, matMetal));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const bandY = L.cupBotY + L.bowlH * 0.56;
    const bandR = evalCupR(bandY);
    const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [bandR - 0.004 * S, bandY - 0.011 * S],
        [bandR + 0.007 * S, bandY - 0.008 * S],
        [bandR + 0.007 * S, bandY + 0.008 * S],
        [bandR - 0.004 * S, bandY + 0.011 * S]
    ], 22));
    animGroup.add(makeMesh('cup_belly_band', bellyBandGeo, matTrim));
    bellyBandGeo.dispose();

    const accentRingY = L.cupBotY + L.bowlH * 0.84;
    const accentRingR = evalCupR(accentRingY);
    const accentBandGeo = makeLatheProfile([
        [accentRingR - 0.003 * S, accentRingY - 0.006 * S],
        [accentRingR + 0.006 * S, accentRingY - 0.004 * S],
        [accentRingR + 0.006 * S, accentRingY + 0.004 * S],
        [accentRingR - 0.003 * S, accentRingY + 0.006 * S]
    ], 20);
    animGroup.add(makeMesh('cup_upper_racing_band', accentBandGeo, matAccent));
    accentBandGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const stud = makeMesh(`cup_belly_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * (bandR + 0.008 * S), bandY, Math.sin(ang) * (bandR + 0.008 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Front & Back Round Racing Crest Medallions
    const rMed = 0.036 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [rMed * 1.06, -0.008 * S],
        [rMed * 1.06, 0.004 * S],
        [rMed * 0.96, 0.009 * S],
        [0, 0.009 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);

    const medFront = markNamedPart(makeMesh('cup_front_medallion', medGeo, matTrim));
    medFront.position.set(0, bandY, bandR + 0.007 * S);
    animGroup.add(medFront);

    mountSurfaceDecal('cup_front_medallion_decal', medFront, matMedallionDecal, [rMed * 1.72, rMed * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const medBack = makeMesh('cup_back_medallion', medGeo, matTrim);
    medBack.rotation.y = Math.PI;
    medBack.position.set(0, bandY, -(bandR + 0.007 * S));
    animGroup.add(medBack);

    mountSurfaceDecal('cup_back_medallion_decal', medBack, matMedallionDecal, [rMed * 1.72, rMed * 1.72], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });
    medGeo.dispose();

    // 4. Twin Swept Aerodynamic Racing Handles (Left & Right)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.3));
    const yTopLug = L.cupBotY + L.bowlH * 0.86;
    const yBotLug = L.cupBotY + L.bowlH * 0.22;
    const rTopLug = evalCupR(yTopLug);
    const rBotLug = evalCupR(yBotLug);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const handlePts = [
            [sgn * (rTopLug - 0.012 * S), yTopLug, 0],
            [sgn * (rTopLug + 0.048 * S), yTopLug + 0.022 * S, 0],
            [sgn * (L.rCupLip + 0.072 * S), L.cupMidY + 0.024 * S, 0],
            [sgn * (L.rCupBelly + 0.046 * S), L.cupMidY - 0.036 * S, 0],
            [sgn * (rBotLug + 0.024 * S), yBotLug - 0.008 * S, 0],
            [sgn * (rBotLug - 0.012 * S), yBotLug, 0]
        ];
        const handleRadii = [0.010 * S, 0.014 * S, 0.015 * S, 0.012 * S, 0.010 * S, 0.009 * S];
        const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 16, 8, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [0, 0, 1]
        }));
        animGroup.add(markNamedPart(makeMesh(`cup_handle_${side}`, handleGeo, matTrim)));
        handleGeo.dispose();

        const lugTop = makeMesh(`handle_lug_top_${side}`, lugGeo, matMetal);
        lugTop.position.set(sgn * (rTopLug + 0.002 * S), yTopLug, 0);
        animGroup.add(lugTop);

        const lugBot = makeMesh(`handle_lug_bot_${side}`, lugGeo, matMetal);
        lugBot.position.set(sgn * (rBotLug + 0.002 * S), yBotLug, 0);
        animGroup.add(lugBot);
    }
    lugGeo.dispose();

    // 5. Optional Victory Crown Core, Laurel Wreath & Rear Checkered Flags
    if (hasCrownAndLaurel) {
        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.cupInnerBotY - 0.008 * S],
            [0.026 * S, L.cupInnerBotY - 0.008 * S],
            [0.016 * S, L.cupMidY + 0.02 * S],
            [0.011 * S, L.coreY - L.rCore * 0.72],
            [0.022 * S, L.coreY - L.rCore * 0.56],
            [0, L.coreY - L.rCore * 0.50]
        ], 12));
        animGroup.add(markNamedPart(makeMesh('cup_inner_spire', spireGeo, matTrim)));
        spireGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        });

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
        gemGeo.scale(1.0, 1.28, 1.0);
        corePivot.add(markNamedPart(makeMesh('victory_core_gem', gemGeo, matCore, false)));
        gemGeo.dispose();

        const crownRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCore * 1.15, -0.007 * S],
            [L.rCore * 1.46, -0.004 * S],
            [L.rCore * 1.46, 0.004 * S],
            [L.rCore * 1.15, 0.007 * S]
        ], 16));
        const crownRing = makeMesh('victory_core_ring', crownRingGeo, matTrim);
        crownRing.rotation.x = 0.32;
        corePivot.add(crownRing);
        crownRingGeo.dispose();

        const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.2));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const wreathPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const y = L.cupBotY + L.bowlH * (0.16 + t * 0.56);
                const ang = sgn * (0.28 + t * 0.92);
                const r = evalCupR(y) + 0.011 * S;
                wreathPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
            }
            const branchGeo = makeTaperedTube(wreathPts, 0.005 * S, 10, 6);
            animGroup.add(markNamedPart(makeMesh(`laurel_branch_${side}`, branchGeo, matTrim)));
            branchGeo.dispose();

            for (let k = 1; k <= 4; k++) {
                const pt = wreathPts[k];
                const leaf = makeMesh(`laurel_leaf_${side}_${k}`, leafGeo, matMetal);
                leaf.position.set(pt[0], pt[1], pt[2]);
                leaf.rotation.set(0.25, sgn * (0.55 + k * 0.16), sgn * 0.42);
                animGroup.add(leaf);
            }

            const poleBase = [sgn * (L.collarW * 0.28), L.plinthTopY - 0.006 * S, -(L.collarD * 0.34)];
            const poleTop = [sgn * (L.rCupLip * 1.24), L.cupTopY - 0.018 * S, -(L.rCupBelly * 1.18)];
            animGroup.add(makeStrutBetween(`racing_flag_pole_${side}`, poleBase, poleTop, [0.0065 * S, 0.005 * S], matTrim, {
                embedA: 0.014 * S,
                embedB: 0.004 * S,
                radialSeg: 8
            }));

            const flagW = 0.088 * S;
            const flagH = 0.058 * S;
            const flagGeo = makeSubdividedSheet(flagW, flagH, 0.004 * S, {
                segX: 6,
                segY: 4,
                curveZ: 0.012 * S,
                pleatAmp: 0.005 * S,
                pleatCount: 2,
                centered: true
            });
            const flagMesh = markNamedPart(makeMesh(`racing_flag_cloth_${side}`, flagGeo, matFlagDecal));
            flagMesh.position.set(
                poleTop[0] + sgn * (flagW * 0.42),
                poleTop[1] - flagH * 0.42,
                poleTop[2] - 0.008 * S
            );
            flagMesh.rotation.set(-0.14, sgn * 0.36, -sgn * 0.28);
            animGroup.add(flagMesh);
            flagGeo.dispose();
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([footMesh, tierMesh, collarMesh], {
        name: 'col_trophy_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'pickup'
    });
    addAutoCollider([stemMesh, cupMesh], {
        name: 'col_trophy_cup',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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