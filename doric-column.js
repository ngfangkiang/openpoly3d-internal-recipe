// Asset: doric_column | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Classical Greek Doric column on a 3-tier krepidoma with fluted entasis drums, echinus/abacus capital,
// selectable entablature/ruined-drum silhouette, and asymmetric bronze tripod brazier & amphora accents.

export const meta = {
    id: 'doric_column',
    name: 'Classical Doric Column',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_pillar', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['column', 'doric', 'greco_roman', 'temple', 'marble', 'classical', 'architecture', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'aged_travertine', 'obsidian_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 4.0, min: 3.2, max: 5.2, step: 0.4 },
        entablatureStyle: { type: 'select', group: 'structure', default: 'architrave_frieze', options: ['architrave_frieze', 'bare_abacus', 'ruined_drum'] },
        hasBrazierAndWreath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pentelic Temple Column',
            values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 4.0, entablatureStyle: 'architrave_frieze', hasBrazierAndWreath: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Pillar',
            values: { colorway: 'aged_travertine', accentColor: '', columnHeight: 3.2, entablatureStyle: 'bare_abacus', hasBrazierAndWreath: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Parthenon Order',
            values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 5.2, entablatureStyle: 'architrave_frieze', hasBrazierAndWreath: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Torch Sanctuary',
            values: { colorway: 'obsidian_bronze', accentColor: '#FF9E2C', columnHeight: 4.4, entablatureStyle: 'architrave_frieze', hasBrazierAndWreath: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ruined Acropolis Drum',
            values: { colorway: 'aged_travertine', accentColor: '', columnHeight: 3.6, entablatureStyle: 'ruined_drum', hasBrazierAndWreath: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ionic_temple_portico', 'roman_marble_brazier', 'classical_amphora_urn', 'greco_roman_statue_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'aged_travertine', 'obsidian_bronze'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 3.2, 5.2, 4.0);
    const entablatureStyle = pick(options.entablatureStyle, ['architrave_frieze', 'bare_abacus', 'ruined_drum'], 'architrave_frieze');
    const hasBrazierAndWreath = options.hasBrazierAndWreath !== undefined ? Boolean(options.hasBrazierAndWreath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, entablatureStyle, hasBrazierAndWreath, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_marble: {
            marble: '#F2ECE1', marbleTrim: '#E2D8C8', darkStone: '#C7BDAE',
            bronze: '#6D583F', gold: '#D4A24C', terracotta: '#B85D3B',
            moss: '#568A48', glow: '#FF9E2C', motifBg: '#2E4057'
        },
        aged_travertine: {
            marble: '#E5D5BA', marbleTrim: '#D3BF9E', darkStone: '#B39E7D',
            bronze: '#5A4A3A', gold: '#C99642', terracotta: '#A65336',
            moss: '#4F7E42', glow: '#FFAE38', motifBg: '#6B3E2E'
        },
        obsidian_bronze: {
            marble: '#4B525E', marbleTrim: '#3C424D', darkStone: '#2D323B',
            bronze: '#7E5E36', gold: '#E0AE52', terracotta: '#8E4630',
            moss: '#3E6E4A', glow: '#FF9E2C', motifBg: '#252B36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isRuined = entablatureStyle === 'ruined_drum';
    const hasEntablature = entablatureStyle === 'architrave_frieze';

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        krep1W: 2.36 * S, krep1H: 0.22 * S, krep1D: 2.36 * S,
        krep2W: 1.98 * S, krep2H: 0.20 * S, krep2D: 1.98 * S,
        styloW: 1.60 * S, styloH: 0.20 * S, styloD: 1.60 * S,
        rBase: 0.44 * S,
        rEntasis: 0.455 * S,
        rNeck: 0.35 * S,
        shaftH: (columnHeight - 0.98) * S,
        neckH: 0.14 * S,
        echinusH: 0.26 * S,
        abacusW: 1.18 * S,
        abacusH: 0.20 * S,
        architraveW: 1.88 * S,
        architraveH: 0.34 * S,
        architraveD: 1.16 * S,
        friezeW: 1.84 * S,
        friezeH: 0.44 * S,
        friezeD: 1.12 * S,
        corniceW: 2.08 * S,
        corniceH: 0.18 * S,
        corniceD: 1.38 * S,
        rBrazier: 0.21 * S
    });

    const matMarble = makeMat('mat_doric_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.85, metalness: 0.02, microKind: 'stone'
    });
    const matMarbleTrim = makeMat('mat_doric_trim', 'secondary_trim', {
        color: pal.marbleTrim, roughness: 0.80, metalness: 0.02, microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_doric_plinth', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.89, metalness: 0.02, microKind: 'stone'
    });
    const matBronze = makeMat('mat_doric_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGold = makeMat('mat_doric_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matTerracotta = makeMat('mat_doric_terracotta', 'primary_surface', {
        color: pal.terracotta, roughness: 0.72, metalness: 0.03
    });
    const matMoss = makeMat('mat_doric_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.02
    });
    const matEmber = makeMat('mat_doric_ember', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_doric_marble) matByName.mat_doric_marble.color.set(p.marble);
        if (matByName.mat_doric_trim) matByName.mat_doric_trim.color.set(p.marbleTrim);
        if (matByName.mat_doric_plinth) matByName.mat_doric_plinth.color.set(p.darkStone);
        if (matByName.mat_doric_bronze) matByName.mat_doric_bronze.color.set(p.bronze);
        if (matByName.mat_doric_gold) matByName.mat_doric_gold.color.set(p.gold);
        if (matByName.mat_doric_terracotta) matByName.mat_doric_terracotta.color.set(p.terracotta);
        if (matByName.mat_doric_moss) matByName.mat_doric_moss.color.set(p.moss);
        if (matByName.mat_doric_ember) {
            matByName.mat_doric_ember.color.set(g);
            setDayEmissive(matByName.mat_doric_ember, g, 0.24);
            setNightEmissive(matByName.mat_doric_ember, g, 1.55);
        }
    });

    // Helper: Build scalloped 16-flute Doric cross-section profile (unit radius)
    const makeFlutedProfile = (fluteCount, depthRatio) => {
        const pts = [];
        const stepsPerFlute = 3;
        const total = fluteCount * stepsPerFlute;
        for (let i = 0; i < total; i++) {
            const ang = (i / total) * Math.PI * 2;
            const sub = i % stepsPerFlute;
            const r = sub === 0 ? 1.0 : (sub === 1 ? 1.0 - depthRatio * 0.85 : 1.0 - depthRatio * 0.85);
            const rMid = sub === 0 ? 1.0 : (1.0 - depthRatio);
            const rr = sub === 1 ? rMid : r;
            pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        return pts;
    };

    // Helper: Evaluate classical Doric entasis radius at normalized height t in [0, 1]
    const evalEntasisR = (t) => {
        const linear = L.rBase + (L.rNeck - L.rBase) * t;
        const bulge = Math.sin(t * Math.PI) * (L.rEntasis - L.rBase + 0.018 * S) * (1 - 0.35 * t);
        return linear + bulge;
    };

    const flutedPts = makeFlutedProfile(16, 0.085);

    // 1. THREE-TIER KREPIDOMA & STYLOBATE PLINTH
    const krep1 = markNamedPart(makeMesh('krepidoma_step_1', bakeConvexEdgeHighlight(makeRoundedBox(L.krep1W, L.krep1H, L.krep1D, 0.045 * S, 2, L.smooth)), matDarkStone));
    krep1.position.set(0, L.krep1H * 0.5, 0);
    animGroup.add(krep1);

    const krep2Y = L.krep1H - 0.015 * S;
    const krep2 = markNamedPart(makeMesh('krepidoma_step_2', bakeConvexEdgeHighlight(makeRoundedBox(L.krep2W, L.krep2H, L.krep2D, 0.04 * S, 2, L.smooth)), matMarbleTrim));
    krep2.position.set(0, krep2Y + L.krep2H * 0.5, 0);
    animGroup.add(krep2);

    const styloY = krep2Y + L.krep2H - 0.015 * S;
    const stylo = markNamedPart(makeMesh('stylobate_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.styloW, L.styloH, L.styloD, 0.038 * S, 2, L.smooth)), matMarble));
    stylo.position.set(0, styloY + L.styloH * 0.5, 0);
    animGroup.add(stylo);

    // Corner ashlar curb blocks on krepidoma_step_1 for back_34 & top_down masonry rhythm
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.08 * S, 0.32 * S, 0.02 * S, 1, 2.5));
    for (const [ci, cx, cz] of [
        [1, -L.krep1W * 0.42, L.krep1D * 0.42],
        [2, L.krep1W * 0.42, -L.krep1D * 0.42],
        [3, -L.krep1W * 0.42, -L.krep1D * 0.42]
    ]) {
        const curb = makeMesh(`plinth_corner_stone_${ci}`, curbGeo, matDarkStone);
        curb.position.set(cx, L.krep1H + 0.02 * S, cz);
        curb.rotation.y = (rand() - 0.5) * 0.05;
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const shaftBaseY = styloY + L.styloH - 0.015 * S;

    // Grounding base collar ring (subtle stylized shadow seam on stylobate)
    const baseCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rBase + 0.065 * S, 0],
        [L.rBase + 0.065 * S, 0.045 * S],
        [L.rBase + 0.03 * S, 0.085 * S],
        [L.rBase - 0.02 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 24);
    const baseCollar = makeMesh('column_base_collar', baseCollarGeo, matMarbleTrim);
    baseCollar.position.set(0, shaftBaseY, 0);
    animGroup.add(baseCollar);

    // 2. FLUTED DORIC MARBLE DRUMS WITH ENTASIS
    const drumCount = isRuined ? 2 : 3;
    const drumH = L.shaftH / 3;
    let currentShaftTopY = shaftBaseY + 0.06 * S;

    for (let d = 0; d < drumCount; d++) {
        const t0 = d / 3;
        const t1 = (d + 1) / 3;
        const y0 = shaftBaseY + 0.05 * S + d * drumH;
        const y1 = y0 + drumH + 0.012 * S;
        const r0 = evalEntasisR(t0);
        const rMid = evalEntasisR((t0 + t1) * 0.5);
        const r1 = evalEntasisR(t1);

        const drumGeo = makeLoftSurface(
            [[0, y0, 0], [0, (y0 + y1) * 0.5, 0], [0, y1, 0]],
            [
                { t: 0, profile: flutedPts, scale: r0 },
                { t: 0.5, profile: flutedPts, scale: rMid },
                { t: 1, profile: flutedPts, scale: r1 }
            ],
            { tubularSeg: 5, radialSeg: flutedPts.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        );
        const drumMesh = markNamedPart(makeMesh(`shaft_drum_${d + 1}`, drumGeo, matMarble));
        animGroup.add(drumMesh);
        currentShaftTopY = y1;

        if (d < drumCount - 1) {
            const seamR = r1 * 0.965;
            const seamGeo = makeLatheProfile([
                [0, -0.014 * S],
                [seamR, -0.014 * S],
                [seamR + 0.018 * S, 0],
                [seamR, 0.014 * S],
                [0, 0.014 * S]
            ], 24);
            const seam = makeMesh(`drum_seam_${d + 1}`, seamGeo, matDarkStone);
            seam.position.set(0, y1 - 0.004 * S, 0);
            animGroup.add(seam);
        }
    }

    let topSocketY = currentShaftTopY;

    if (!isRuined) {
        // 3. DORIC CAPITAL: HYPOTRACHELION -> ANNULETS -> ECHINUS -> ABACUS
        const capBaseY = currentShaftTopY - 0.012 * S;
        const neckGeo = makeLatheProfile([
            [0, 0],
            [L.rNeck * 0.96, 0],
            [L.rNeck * 0.92, L.neckH * 0.35],
            [L.rNeck * 0.98, L.neckH * 0.7],
            [L.rNeck * 1.03, L.neckH],
            [0, L.neckH]
        ], 24);
        const neckMesh = markNamedPart(makeMesh('capital_necking', neckGeo, matMarbleTrim));
        neckMesh.position.set(0, capBaseY, 0);
        animGroup.add(neckMesh);

        const annuletBaseY = capBaseY + L.neckH - 0.01 * S;
        for (let a = 0; a < 3; a++) {
            const rAnn = L.rNeck * (1.06 + a * 0.065);
            const annGeo = makeLatheProfile([
                [0, 0],
                [rAnn, 0],
                [rAnn + 0.016 * S, 0.018 * S],
                [rAnn, 0.036 * S],
                [0, 0.036 * S]
            ], 24);
            const ann = makeMesh(`capital_annulet_${a + 1}`, annGeo, a === 1 ? matGold : matMarbleTrim);
            ann.position.set(0, annuletBaseY + a * 0.032 * S, 0);
            animGroup.add(ann);
        }

        const echinusY = annuletBaseY + 0.088 * S;
        const rEchTop = L.abacusW * 0.47;
        const echinusGeo = makeLatheProfile([
            [0, 0],
            [L.rNeck * 1.15, 0],
            [L.rNeck * 1.32, L.echinusH * 0.38],
            [rEchTop * 0.94, L.echinusH * 0.78],
            [rEchTop, L.echinusH * 0.94],
            [rEchTop * 0.96, L.echinusH],
            [0, L.echinusH]
        ], 28);
        const echinus = markNamedPart(makeMesh('capital_echinus', echinusGeo, matMarble));
        echinus.position.set(0, echinusY, 0);
        animGroup.add(echinus);

        const abacusY = echinusY + L.echinusH - 0.015 * S;
        const abacus = markNamedPart(makeMesh('capital_abacus', bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.032 * S, 2, L.smooth)), matMarble));
        abacus.position.set(0, abacusY + L.abacusH * 0.5, 0);
        animGroup.add(abacus);

        // Bronze corner pins/bosses on abacus for hardware sheen contrast
        const bossGeo = makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const boss = makeMesh(`abacus_boss_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matGold);
                boss.position.set(sx * (L.abacusW * 0.42), abacusY + L.abacusH * 0.5, sz * (L.abacusW * 0.42));
                animGroup.add(boss);
            }
        }
        bossGeo.dispose();

        topSocketY = abacusY + L.abacusH;

        // 4. OPTIONAL ENTABLATURE (ARCHITRAVE + TAENIA + TRIGLYPH/METOPE FRIEZE + GEISON CORNICE)
        if (hasEntablature) {
            const archY = topSocketY - 0.015 * S;
            const architrave = markNamedPart(makeMesh('entablature_architrave', bakeConvexEdgeHighlight(makeRoundedBox(L.architraveW, L.architraveH, L.architraveD, 0.028 * S, 2, L.smooth)), matMarbleTrim));
            architrave.position.set(0, archY + L.architraveH * 0.5, 0);
            animGroup.add(architrave);

            const taeniaY = archY + L.architraveH - 0.02 * S;
            const taenia = makeMesh('entablature_taenia', bakeConvexEdgeHighlight(makeRoundedBox(L.architraveW + 0.09 * S, 0.075 * S, L.architraveD + 0.09 * S, 0.018 * S, 1, 2.5)), matMarble);
            taenia.position.set(0, taeniaY + 0.0375 * S, 0);
            animGroup.add(taenia);

            // Regulae blocks under taenia (front & back)
            const regulaGeo = makeRoundedBox(0.24 * S, 0.055 * S, 0.06 * S, 0.012 * S, 1, 2.5);
            for (const sz of [-1, 1]) {
                for (const [ri, rx] of [-0.62 * S, 0, 0.62 * S].entries()) {
                    const reg = makeMesh(`regula_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, regulaGeo, matGold);
                    reg.position.set(rx, taeniaY - 0.028 * S, sz * (L.architraveD * 0.5 + 0.022 * S));
                    animGroup.add(reg);
                }
            }
            regulaGeo.dispose();

            const friezeY = taeniaY + 0.065 * S;
            const frieze = markNamedPart(makeMesh('entablature_frieze', bakeConvexEdgeHighlight(makeRoundedBox(L.friezeW, L.friezeH, L.friezeD, 0.025 * S, 2, L.smooth)), matDarkStone));
            frieze.position.set(0, friezeY + L.friezeH * 0.5, 0);
            animGroup.add(frieze);

            // Sculpted 3-bar triglyphs on front, back, left & right
            const trigBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.friezeH - 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.5));
            for (const sz of [-1, 1]) {
                for (const [ti, tx] of [-0.62 * S, 0, 0.62 * S].entries()) {
                    for (const [bi, bx] of [-0.075 * S, 0, 0.075 * S].entries()) {
                        const bar = makeMesh(`triglyph_${sz > 0 ? 'f' : 'b'}_${ti + 1}_${bi + 1}`, trigBarGeo, matMarble);
                        bar.position.set(tx + bx, friezeY + L.friezeH * 0.5, sz * (L.friezeD * 0.5 + 0.02 * S));
                        animGroup.add(bar);
                    }
                }
            }
            for (const sx of [-1, 1]) {
                for (const [bi, bz] of [-0.075 * S, 0, 0.075 * S].entries()) {
                    const bar = makeMesh(`triglyph_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, trigBarGeo, matMarble);
                    bar.position.set(sx * (L.friezeW * 0.5 + 0.02 * S), friezeY + L.friezeH * 0.5, bz);
                    animGroup.add(bar);
                }
            }
            trigBarGeo.dispose();

            // 512px Classical Greco-Roman Metope Relief Decal (Meander Border + Golden Laurel Wreath)
            const metopeMat = makeCanvasDecal('mat_doric_metope_decal', (ctx2d, w, h) => {
                ctx2d.fillStyle = pal.motifBg;
                ctx2d.fillRect(0, 0, w, h);
                ctx2d.strokeStyle = pal.gold;
                ctx2d.lineWidth = w * 0.035;
                ctx2d.strokeRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
                ctx2d.lineWidth = w * 0.018;
                ctx2d.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
                const cx = w * 0.5, cy = h * 0.5, rad = w * 0.23;
                ctx2d.strokeStyle = '#F2D078';
                ctx2d.lineWidth = w * 0.03;
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, rad, 0.35, Math.PI * 2 - 0.35);
                ctx2d.stroke();
                ctx2d.fillStyle = pal.gold;
                for (let k = 0; k < 10; k++) {
                    const a = 0.5 + (k / 9) * (Math.PI * 2 - 1.0);
                    ctx2d.save();
                    ctx2d.translate(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
                    ctx2d.rotate(a + Math.PI * 0.5);
                    ctx2d.beginPath();
                    ctx2d.ellipse(0, 0, w * 0.045, w * 0.02, 0, 0, Math.PI * 2);
                    ctx2d.fill();
                    ctx2d.restore();
                }
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
                ctx2d.fill();
            }, { width: 512, height: 512, roughness: 0.42, metalness: 0.25 });

            for (const [mi, mx] of [-0.31 * S, 0.31 * S].entries()) {
                mountSurfaceDecal(`metope_front_${mi + 1}`, frieze, metopeMat, [0.30 * S, 0.30 * S], {
                    face: '+z', offsetUV: [mx, 0], surfaceOffset: 0.005 * S, parent: animGroup
                });
                mountSurfaceDecal(`metope_back_${mi + 1}`, frieze, metopeMat, [0.30 * S, 0.30 * S], {
                    face: '-z', offsetUV: [mx, 0], surfaceOffset: 0.005 * S, parent: animGroup
                });
            }

            const corniceY = friezeY + L.friezeH - 0.015 * S;
            const cornice = markNamedPart(makeMesh('entablature_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.032 * S, 2, L.smooth)), matMarble));
            cornice.position.set(0, corniceY + L.corniceH * 0.5, 0);
            animGroup.add(cornice);

            const simaY = corniceY + L.corniceH - 0.012 * S;
            const sima = makeMesh('entablature_sima', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW - 0.14 * S, 0.11 * S, L.corniceD - 0.14 * S, 0.025 * S, 2, L.smooth)), matMarbleTrim);
            sima.position.set(0, simaY + 0.055 * S, 0);
            animGroup.add(sima);

            // Corner sculpted acroteria finials
            const acroGeo = makeLatheProfile([
                [0, 0],
                [0.10 * S, 0],
                [0.11 * S, 0.06 * S],
                [0.065 * S, 0.16 * S],
                [0.08 * S, 0.22 * S],
                [0.025 * S, 0.28 * S],
                [0, 0.30 * S]
            ], 12);
            for (const sx of [-1, 1]) {
                const acro = makeMesh(`cornice_acroterion_${sx > 0 ? 'l' : 'r'}`, acroGeo, matGold);
                acro.position.set(sx * (L.corniceW * 0.43), simaY + 0.08 * S, L.corniceD * 0.38);
                animGroup.add(acro);
            }
            acroGeo.dispose();

            topSocketY = simaY + 0.11 * S;
        }
    } else {
        // RUINED DRUM TOP: Chiseled fractured marble crown + fallen fluted drum clamped on krepidoma
        const fracGeo = makeFaceted(makeSmoothBlob(evalEntasisR(0.67) * 0.94, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 42 }));
        const fracCrown = markNamedPart(makeMesh('ruined_fracture_crown', fracGeo, matMarbleTrim));
        fracCrown.position.set(0, currentShaftTopY - 0.04 * S, 0);
        animGroup.add(fracCrown);

        const fallenGeo = makeLoftSurface(
            [[0, -0.26 * S, 0], [0, 0.26 * S, 0]],
            [
                { t: 0, profile: flutedPts, scale: L.rNeck * 1.04 },
                { t: 1, profile: flutedPts, scale: L.rNeck * 0.96 }
            ],
            { tubularSeg: 4, radialSeg: flutedPts.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        );
        const fallenDrum = markNamedPart(makeMesh('fallen_column_drum', fallenGeo, matMarble));
        fallenDrum.position.set(-0.68 * S, L.krep1H + L.rNeck * 0.88, 0.66 * S);
        fallenDrum.rotation.set(Math.PI * 0.5, 0.55, 0.12);
        animGroup.add(fallenDrum);

        topSocketY = currentShaftTopY + 0.14 * S;
    }

    // 5. ASYMMETRIC HERO ACCENTS (BRONZE TRIPOD BRAZIER + CLASSICAL TERRACOTTA AMPHORA + MOSS)
    if (hasBrazierAndWreath) {
        // Clamped strictly inside stylobate_deck / krepidoma_step_2 footprint
        const brazX = 0.68 * S;
        const brazZ = 0.68 * S;
        const brazBaseY = krep2Y + L.krep2H - 0.015 * S;
        const bowlY = brazBaseY + 0.58 * S;

        for (let legIdx = 0; legIdx < 3; legIdx++) {
            const ang = (legIdx / 3) * Math.PI * 2 + 0.4;
            const footX = brazX + Math.cos(ang) * (L.rBrazier * 0.92);
            const footZ = brazZ + Math.sin(ang) * (L.rBrazier * 0.92);
            const topX = brazX + Math.cos(ang) * (L.rBrazier * 0.62);
            const topZ = brazZ + Math.sin(ang) * (L.rBrazier * 0.62);
            makeStrutBetween(
                `brazier_leg_${legIdx + 1}`,
                [footX, brazBaseY, footZ],
                [topX, bowlY + 0.04 * S, topZ],
                0.024 * S, matBronze, { parent: animGroup, embed: 0.025 * S }
            );
        }

        const brazRingGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.78, 0],
            [L.rBrazier * 0.84, 0.025 * S],
            [L.rBrazier * 0.78, 0.05 * S],
            [0, 0.05 * S]
        ], 18);
        const brazRing = makeMesh('brazier_mid_ring', brazRingGeo, matGold);
        brazRing.position.set(brazX, brazBaseY + 0.24 * S, brazZ);
        animGroup.add(brazRing);

        const bowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.45, 0.02 * S],
            [L.rBrazier * 0.92, 0.09 * S],
            [L.rBrazier * 1.12, 0.17 * S],
            [L.rBrazier * 1.02, 0.20 * S],
            [L.rBrazier * 0.78, 0.14 * S],
            [0, 0.12 * S]
        ], 20);
        const brazBowl = markNamedPart(makeMesh('brazier_bronze_bowl', bowlGeo, matBronze));
        brazBowl.position.set(brazX, bowlY, brazZ);
        animGroup.add(brazBowl);

        const emberGeo = makeSmoothBlob(L.rBrazier * 0.64, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 11 });
        const emberCore = markNamedPart(makeMesh('brazier_ember_core', emberGeo, matEmber, false));
        emberCore.position.set(brazX, bowlY + 0.16 * S, brazZ);
        animGroup.add(emberCore);

        // Terracotta Greek amphora tucked on back-left of krepidoma_step_2 for back_34 & top_down silhouette
        const ampX = -0.74 * S;
        const ampZ = -0.68 * S;
        const ampGeo = makeLatheProfile([
            [0, 0],
            [0.09 * S, 0],
            [0.11 * S, 0.06 * S],
            [0.21 * S, 0.24 * S],
            [0.19 * S, 0.40 * S],
            [0.085 * S, 0.50 * S],
            [0.095 * S, 0.60 * S],
            [0.13 * S, 0.64 * S],
            [0.08 * S, 0.65 * S],
            [0, 0.61 * S]
        ], 18);
        const amphora = markNamedPart(makeMesh('classical_amphora', ampGeo, matTerracotta));
        amphora.position.set(ampX, brazBaseY, ampZ);
        animGroup.add(amphora);

        for (const sgn of [-1, 1]) {
            const hGeo = makeTaperedTube([
                [ampX + sgn * 0.08 * S, brazBaseY + 0.56 * S, ampZ],
                [ampX + sgn * 0.22 * S, brazBaseY + 0.52 * S, ampZ],
                [ampX + sgn * 0.18 * S, brazBaseY + 0.34 * S, ampZ]
            ], [0.022 * S, 0.020 * S, 0.022 * S], 10, 8);
            animGroup.add(makeMesh(`amphora_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matTerracotta));
        }

        // Front-left stylobate bronze dedication plaque
        const plaque = makeMesh('stylobate_bronze_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.12 * S, 0.06 * S, 0.015 * S, 1, 2.5)), matBronze);
        plaque.position.set(-0.36 * S, styloY + L.styloH * 0.5, L.styloD * 0.5 + 0.018 * S);
        animGroup.add(plaque);

        addSocket('brazier_fx', animGroup, [brazX, bowlY + 0.24 * S, brazZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    }

    // Subtle organic moss cushions on krepidoma steps for diorama warmth
    const mossGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 7 });
    for (const [mi, mx, my, mz] of [
        [1, -0.84 * S, L.krep1H + 0.03 * S, 0.82 * S],
        [2, 0.82 * S, L.krep1H + 0.03 * S, -0.78 * S],
        [3, -0.58 * S, styloY + L.styloH + 0.02 * S, 0.56 * S]
    ]) {
        const moss = makeMesh(`plinth_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = rand() * Math.PI * 2;
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 6. MANDATORY SOCKETS & ANALYTICAL COLLIDER
    addSocket('front_entry', animGroup, [0, L.krep1H, L.krep1D * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, topSocketY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_doric_column', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}