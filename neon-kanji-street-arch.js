// Asset: neon_kanji_street_arch | Pack: cyberpunk_district | OpenPoly3D V1.0 Recipe
// Role: Street-spanning cyberpunk torii archway with 512px neon kanji signage, asymmetric utility rig, and open vehicle clearance.
// Budget: ~42-68 authored meshes | 3,500-9,500 tris | static_diorama | bottom-only

export const meta = {
    id: 'neon_kanji_street_arch',
    name: 'Neon Kanji Street Arch',
    pack: 'cyberpunk_district',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'street_archway', 'night_neon', 'equippable_sockets'],
    sceneTags: ['cyberpunk', 'arch', 'torii', 'neon', 'kanji', 'street', 'gate', 'signage', 'vinyl_chibi'],
    region: ['jp'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinjuku_magenta', options: ['shinjuku_magenta', 'neo_cyan', 'amber_shogun'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanWidth: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.4 },
        hasSideSignAndRig: { type: 'boolean', group: 'structure', default: true },
        hasUpperTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shinjuku Neon Arch', values: { colorway: 'shinjuku_magenta', accentColor: '', spanWidth: 6.4, hasSideSignAndRig: true, hasUpperTruss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Alley Gate', values: { colorway: 'neo_cyan', accentColor: '', spanWidth: 5.2, hasSideSignAndRig: false, hasUpperTruss: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Shogun Avenue', values: { colorway: 'amber_shogun', accentColor: '', spanWidth: 7.6, hasSideSignAndRig: true, hasUpperTruss: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Cyber District', values: { colorway: 'shinjuku_magenta', accentColor: '#00E5FF', spanWidth: 6.4, hasSideSignAndRig: true, hasUpperTruss: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Gantry Span', values: { colorway: 'neo_cyan', accentColor: '#FF3B6B', spanWidth: 6.8, hasSideSignAndRig: false, hasUpperTruss: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_ramen_kiosk', 'neon_holo_billboard', 'cyber_street_vending_pod', 'cyber_alley_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinjuku_magenta', 'neo_cyan', 'amber_shogun'], 'shinjuku_magenta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanWidth = clamp(options.spanWidth, 5.2, 7.6, 6.4);
    const hasSideSignAndRig = options.hasSideSignAndRig !== undefined ? Boolean(options.hasSideSignAndRig) : true;
    const hasUpperTruss = options.hasUpperTruss !== undefined ? Boolean(options.hasUpperTruss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spanWidth, hasSideSignAndRig, hasUpperTruss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shinjuku_magenta: {
            hull: '#2B303B', trim: '#525B6B', concrete: '#5A606B', accentBand: '#C93B4B',
            neonMain: '#FF3B6B', neonAlt: '#00E5FF', kanjiBg: '#171923'
        },
        neo_cyan: {
            hull: '#252E3C', trim: '#7A8B9E', concrete: '#545B66', accentBand: '#2F6FD6',
            neonMain: '#00E5FF', neonAlt: '#FF9E2C', kanjiBg: '#121A26'
        },
        amber_shogun: {
            hull: '#34292A', trim: '#B88A44', concrete: '#645E58', accentBand: '#B83333',
            neonMain: '#FF9E2C', neonAlt: '#FF3B6B', kanjiBg: '#1E1618'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.shinjuku_magenta;
    const neonMainHex = resolveHex(accentColor, pal.neonMain);
    const neonAltHex = pal.neonAlt;

    const halfSpanVal = (spanWidth * 0.5) * S;
    const plinthHVal = 0.72 * S;
    const pillarHVal = 4.65 * S;
    const lowerBeamYVal = plinthHVal + 3.18 * S;
    const upperBeamYVal = plinthHVal + pillarHVal - 0.08 * S;
    const upperBeamHVal = 0.66 * S;
    const topCapYVal = upperBeamYVal + upperBeamHVal + (hasUpperTruss ? 0.86 * S : 0.14 * S);

    const L = strictLayout({
        S,
        halfSpan: halfSpanVal,
        plinthW: 1.38 * S,
        plinthH: plinthHVal,
        plinthD: 1.48 * S,
        pillarW: 0.74 * S,
        pillarH: pillarHVal,
        pillarD: 0.78 * S,
        lowerBeamY: lowerBeamYVal,
        lowerBeamH: 0.36 * S,
        lowerBeamD: 0.66 * S,
        upperBeamY: upperBeamYVal,
        upperBeamH: upperBeamHVal,
        upperBeamD: 0.92 * S,
        signW: Math.min(spanWidth * 0.56, 3.85) * S,
        signH: 1.06 * S,
        signD: 0.34 * S,
        topCapY: topCapYVal
    });

    const matConcrete = makeMat('mat_arch_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matHull = makeMat('mat_arch_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.80
    });
    const matHardware = makeMat('mat_arch_hardware', 'metal_hardware', {
        color: '#3A414A', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccentBand = makeMat('mat_arch_band', 'cloth_accent', {
        color: pal.accentBand, roughness: 0.58, metalness: 0.05
    });
    const matGlass = makeMat('mat_arch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matNeonMain = makeMat('mat_arch_neon_main', 'emissive_core', {
        color: neonMainHex, roughness: 0.14, metalness: 0.06,
        emissive: neonMainHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: neonMainHex, dayEmissiveIntensity: 0.42,
        nightEmissive: neonMainHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matNeonAlt = makeMat('mat_arch_neon_alt', 'emissive_core', {
        color: neonAltHex, roughness: 0.14, metalness: 0.06,
        emissive: neonAltHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: neonAltHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonAltHex, nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinjuku_magenta;
        const gMain = rHex(applied.accentColor, p.neonMain);
        if (matByName.mat_arch_hull) matByName.mat_arch_hull.color.set(p.hull);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_concrete) matByName.mat_arch_concrete.color.set(p.concrete);
        if (matByName.mat_arch_band) matByName.mat_arch_band.color.set(p.accentBand);
        if (matByName.mat_arch_neon_main) {
            matByName.mat_arch_neon_main.color.set(gMain);
            setDayEmissive(matByName.mat_arch_neon_main, gMain, 0.42);
            setNightEmissive(matByName.mat_arch_neon_main, gMain, 1.75);
        }
        if (matByName.mat_arch_neon_alt) {
            matByName.mat_arch_neon_alt.color.set(p.neonAlt);
            setDayEmissive(matByName.mat_arch_neon_alt, p.neonAlt, 0.35);
            setNightEmissive(matByName.mat_arch_neon_alt, p.neonAlt, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.35;

    // 1. Twin Stepped Armored Plinths & Corner Bollards
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.68, L.plinthD, 0.08 * S, 2, smoothVal, 0.94));
    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.18 * S, L.plinthH * 0.34, L.plinthD - 0.18 * S, 0.06 * S, 2, smoothVal, 0.92));
    const bumperGeo = makeRoundedBox(L.plinthW + 0.06 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.50 * S], [0.075 * S, 0.56 * S], [0, 0.58 * S]
    ], 10);

    const plinthMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfSpan;
        const pBase = markNamedPart(makeMesh(`arch_plinth_base_${tag}`, plinthBaseGeo, matConcrete));
        pBase.position.set(px, L.plinthH * 0.34, 0);
        animGroup.add(pBase);
        plinthMeshes.push(pBase);

        const pCap = makeMesh(`arch_plinth_cap_${tag}`, plinthCapGeo, matHull);
        pCap.position.set(px, L.plinthH * 0.68 + L.plinthH * 0.16, 0);
        animGroup.add(pCap);

        for (const sz of [-1, 1]) {
            const bmp = makeMesh(`arch_plinth_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matAccentBand);
            bmp.position.set(px, L.plinthH * 0.36, sz * (L.plinthD * 0.5 + 0.01 * S));
            animGroup.add(bmp);

            const bol = makeMesh(`arch_curb_bollard_${tag}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matHardware);
            bol.position.set(px - sgn * (L.plinthW * 0.38), L.plinthH * 0.66, sz * (L.plinthD * 0.36));
            animGroup.add(bol);
        }
    }
    plinthBaseGeo.dispose();
    plinthCapGeo.dispose();
    bumperGeo.dispose();
    bollardGeo.dispose();

    // 2. Twin Tapered Cyber-Torii Columns, Collars, Recessed Cable Channels & Knee Braces
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.08 * S, 2, smoothVal, 0.88));
    const collarGeo = makeRoundedBox(L.pillarW + 0.16 * S, 0.22 * S, L.pillarD + 0.16 * S, 0.04 * S, 2, 2.4);
    const collarBandGeo = makeRoundedBox(L.pillarW + 0.18 * S, 0.07 * S, L.pillarD + 0.18 * S, 0.02 * S, 1, 2.5);
    const channelGeo = makeRecessedPanel(0.16 * S, L.pillarH * 0.62, 0.36 * S, 0.05 * S, 0.08 * S, 0.02 * S, { upAxis: '+x' });
    const channelGeoR = makeRecessedPanel(0.16 * S, L.pillarH * 0.62, 0.36 * S, 0.05 * S, 0.08 * S, 0.02 * S, { upAxis: '-x' });
    const pillarNeonStripGeo = makeRoundedBox(0.06 * S, L.pillarH * 0.56, 0.06 * S, 0.015 * S, 1, 2.5);

    const pillarMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.halfSpan;
        const pCenterY = L.plinthH + L.pillarH * 0.5 - 0.04 * S;

        const pillar = markNamedPart(makeMesh(`arch_pillar_${tag}`, pillarGeo, matHull));
        pillar.position.set(px, pCenterY, 0);
        animGroup.add(pillar);
        pillarMeshes.push(pillar);

        for (const [ci, frac] of [[1, 0.14], [2, 0.56], [3, 0.90]]) {
            const cy = L.plinthH + L.pillarH * frac;
            const cScale = 1 - 0.11 * frac;
            const col = makeMesh(`arch_pillar_collar_${tag}_${ci}`, collarGeo, matTrim);
            col.scale.set(cScale, 1, cScale);
            col.position.set(px, cy, 0);
            animGroup.add(col);
            if (ci === 2) {
                const band = makeMesh(`arch_pillar_accent_${tag}`, collarBandGeo, matAccentBand);
                band.scale.set(cScale, 1, cScale);
                band.position.set(px, cy, 0);
                animGroup.add(band);
            }
        }

        const ch = makeMesh(`arch_pillar_channel_${tag}`, sgn > 0 ? channelGeo : channelGeoR, matHardware);
        ch.position.set(px + sgn * (L.pillarW * 0.45), pCenterY - 0.10 * S, 0);
        animGroup.add(ch);

        for (const sz of [-1, 1]) {
            const nStrip = makeMesh(`arch_pillar_neon_${tag}_${sz > 0 ? 'f' : 'b'}`, pillarNeonStripGeo, matNeonAlt, false);
            nStrip.position.set(px, pCenterY - 0.08 * S, sz * (L.pillarD * 0.47));
            animGroup.add(nStrip);
        }

        makeStrutBetween(
            `arch_knee_brace_${tag}`,
            [px - sgn * (L.pillarW * 0.38), L.lowerBeamY - 0.85 * S, 0],
            [px - sgn * (L.pillarW * 0.38 + 0.78 * S), L.lowerBeamY - 0.04 * S, 0],
            0.075 * S, matTrim, { parent: animGroup, embed: 0.05 * S }
        );
    }
    pillarGeo.dispose();
    collarGeo.dispose();
    collarBandGeo.dispose();
    channelGeo.dispose();
    channelGeoR.dispose();
    pillarNeonStripGeo.dispose();

    // 3. Lower Tie-Beam (Nuki), End Caps & Underside Downlights
    const lowerSpanW = (L.halfSpan * 2) + L.pillarW + 1.12 * S;
    const lowerBeam = markNamedPart(makeMesh('arch_lower_beam', bakeConvexEdgeHighlight(makeRoundedBox(lowerSpanW, L.lowerBeamH, L.lowerBeamD, 0.06 * S, 2, smoothVal)), matHull));
    lowerBeam.position.set(0, L.lowerBeamY, 0);
    animGroup.add(lowerBeam);

    const lowerCapGeo = makeRoundedBox(0.22 * S, L.lowerBeamH + 0.08 * S, L.lowerBeamD + 0.08 * S, 0.04 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`arch_lower_cap_${sgn > 0 ? 'l' : 'r'}`, lowerCapGeo, matAccentBand);
        cap.position.set(sgn * (lowerSpanW * 0.5 - 0.04 * S), L.lowerBeamY, 0);
        animGroup.add(cap);
    }
    lowerCapGeo.dispose();

    const downlightGeo = makeRoundedBox(0.46 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const dl = makeMesh(`arch_downlight_${sgn > 0 ? 'l' : 'r'}`, downlightGeo, matNeonAlt, false);
        dl.position.set(sgn * (L.halfSpan * 0.48), L.lowerBeamY - L.lowerBeamH * 0.5 - 0.01 * S, 0);
        animGroup.add(dl);
    }
    downlightGeo.dispose();

    // 4. Sweeping Upper Torii-Gantry Beam (Kasagi) sculpted with Beveled Extrude
    const upperHalfW = L.halfSpan + L.pillarW * 0.5 + 1.18 * S;
    const kasagiPts = [
        [-upperHalfW, 0.26 * S],
        [-upperHalfW + 0.55 * S, 0.04 * S],
        [0, 0],
        [upperHalfW - 0.55 * S, 0.04 * S],
        [upperHalfW, 0.26 * S],
        [upperHalfW - 0.14 * S, L.upperBeamH + 0.22 * S],
        [upperHalfW - 0.85 * S, L.upperBeamH + 0.04 * S],
        [0, L.upperBeamH],
        [-upperHalfW + 0.85 * S, L.upperBeamH + 0.04 * S],
        [-upperHalfW + 0.14 * S, L.upperBeamH + 0.22 * S]
    ];
    const upperBeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kasagiPts, L.upperBeamD, 0.06 * S, {
        axis: 'z', cornerRadius: 0.05 * S, bevelSegments: 2
    }));
    const upperBeam = markNamedPart(makeMesh('arch_upper_beam', upperBeamGeo, matHull));
    upperBeam.position.set(0, L.upperBeamY, 0);
    animGroup.add(upperBeam);
    upperBeamGeo.dispose();

    const roofEdgeTrimGeo = makeRoundedBox(upperHalfW * 1.82, 0.12 * S, L.upperBeamD + 0.08 * S, 0.03 * S, 2, 2.4);
    const roofEdgeTrim = makeMesh('arch_upper_trim', roofEdgeTrimGeo, matTrim);
    roofEdgeTrim.position.set(0, L.upperBeamY + L.upperBeamH * 0.84, 0);
    animGroup.add(roofEdgeTrim);
    roofEdgeTrimGeo.dispose();

    // Center Gakuzuka Strut bridging Lower & Upper Beams
    const strutH = (L.upperBeamY - L.lowerBeamY) + 0.12 * S;
    const centerStrut = makeMesh('arch_center_strut', makeRoundedBox(0.42 * S, strutH, 0.44 * S, 0.05 * S, 2, 2.4), matTrim);
    centerStrut.position.set(0, (L.lowerBeamY + L.upperBeamY) * 0.5, 0);
    animGroup.add(centerStrut);

    // 5. Hero 512px Horizontal Neon Kanji Signboard (Front + Back 4-View Polish)
    const signY = (L.lowerBeamY + L.upperBeamY) * 0.5 + 0.04 * S;
    const signHousing = markNamedPart(makeMesh('arch_hero_sign_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.05 * S, 2, smoothVal)), matHardware));
    signHousing.position.set(0, signY, 0);
    animGroup.add(signHousing);

    const signNeonRailGeo = makeRoundedBox(L.signW + 0.10 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rail = makeMesh(`arch_sign_neon_rail_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, signNeonRailGeo, matNeonMain, false);
            rail.position.set(0, signY + sy * (L.signH * 0.5 + 0.02 * S), sz * (L.signD * 0.5 + 0.02 * S));
            animGroup.add(rail);
        }
    }
    signNeonRailGeo.dispose();

    const drawKanjiBanner = (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.kanjiBg, primaryColor: neonAltHex, accentColor: neonMainHex
        });
        ctx2d.fillStyle = 'rgba(12, 14, 22, 0.72)';
        ctx2d.fillRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = neonMainHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = neonAltHex;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);

        // Bold neon kanji glyphs + crisp fallback geometric kanji strokes
        ctx2d.fillStyle = neonMainHex;
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('電 脳 街', w * 0.5, h * 0.48, w - 88);

        ctx2d.fillStyle = neonAltHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('SECTOR 09 // CYBER DISTRICT', w * 0.5, h * 0.84, w - 96);
    };
    const matHeroKanji = makeCanvasDecal('mat_arch_hero_kanji', drawKanjiBanner, {
        width: 512, height: 192, roughness: 0.18, metalness: 0.08,
        dayEmissive: neonMainHex, dayEmissiveIntensity: 0.45,
        nightEmissive: neonMainHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    mountSurfaceDecal('arch_hero_kanji_front', signHousing, matHeroKanji, [L.signW * 0.92, L.signH * 0.84], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });
    mountSurfaceDecal('arch_hero_kanji_back', signHousing, matHeroKanji, [L.signW * 0.92, L.signH * 0.84], {
        face: '-z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    // District Hex Emblems on Plinth Fronts
    const matDistrictBadge = makeCanvasDecal('mat_arch_district_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
            bgColor: pal.kanjiBg, primaryColor: neonAltHex, accentColor: neonMainHex
        });
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('09', w * 0.5, h * 0.52, w - 48);
    }, {
        width: 256, height: 256, roughness: 0.25, metalness: 0.15,
        dayEmissive: neonAltHex, dayEmissiveIntensity: 0.25,
        nightEmissive: neonAltHex, nightEmissiveIntensity: 1.15
    });
    for (const [bi, pMesh] of plinthMeshes.entries()) {
        mountSurfaceDecal(`arch_plinth_badge_${bi === 0 ? 'r' : 'l'}`, pMesh, matDistrictBadge, [0.34 * S, 0.34 * S], {
            face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.012 * S, parent: animGroup
        });
    }

    // 6. Asymmetric Right-Side Street-Tech Utility Cabinet & Bundled Power Conduits (Always-on Asymmetry)
    const rightX = -L.halfSpan;
    const cabMesh = markNamedPart(makeMesh('arch_utility_cabinet', makeRecessedPanel(0.32 * S, 1.08 * S, 0.56 * S, 0.06 * S, 0.12 * S, 0.02 * S, { upAxis: '-x' }), matTrim));
    cabMesh.position.set(rightX - L.pillarW * 0.5 - 0.10 * S, L.plinthH + 1.18 * S, 0);
    animGroup.add(cabMesh);

    const cabStatusBar = makeMesh('arch_cabinet_status', makeRoundedBox(0.05 * S, 0.08 * S, 0.30 * S, 0.01 * S, 1, 2.4), matNeonAlt, false);
    cabStatusBar.position.set(rightX - L.pillarW * 0.5 - 0.24 * S, L.plinthH + 1.52 * S, 0);
    animGroup.add(cabStatusBar);

    const rConduit = 0.045 * S;
    for (const dz of [-0.14 * S, 0.14 * S]) {
        const conduitPts = [
            [rightX - L.pillarW * 0.5 - 0.08 * S, L.plinthH + 1.66 * S, dz],
            [rightX - L.pillarW * 0.5 - 0.14 * S, L.plinthH + 2.45 * S, dz],
            [rightX - L.pillarW * 0.46, L.lowerBeamY - 0.12 * S, dz],
            [rightX - L.pillarW * 0.42, L.upperBeamY + 0.10 * S, dz]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, rConduit, 14, 8);
        animGroup.add(makeMesh(`arch_power_conduit_${dz > 0 ? 'f' : 'b'}`, conduitGeo, matHardware));
        conduitGeo.dispose();
    }

    // 7. Structure Knob A: Cantilevered Vertical Kanji Blade Sign (Left) + Roof Sensor Mast (Right)
    if (hasSideSignAndRig) {
        const leftX = L.halfSpan;
        const vSignX = leftX + L.pillarW * 0.5 + 0.56 * S;
        const vSignY = L.plinthH + 2.55 * S;
        const vSignW = 0.72 * S;
        const vSignH = 2.08 * S;
        const vSignD = 0.22 * S;

        for (const dy of [-0.68 * S, 0.68 * S]) {
            makeStrutBetween(
                `arch_vsign_bracket_${dy > 0 ? 't' : 'b'}`,
                [leftX + L.pillarW * 0.40, vSignY + dy, 0],
                [vSignX - vSignW * 0.42, vSignY + dy, 0],
                0.042 * S, matHardware, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const vSignBox = markNamedPart(makeMesh('arch_vert_kanji_housing', bakeConvexEdgeHighlight(makeRoundedBox(vSignW, vSignH, vSignD, 0.04 * S, 2, smoothVal)), matHardware));
        vSignBox.position.set(vSignX, vSignY, 0);
        animGroup.add(vSignBox);

        const vSignEdgeGeo = makeRoundedBox(0.05 * S, vSignH + 0.08 * S, 0.05 * S, 0.015 * S, 1, 2.5);
        const vSignEdge = makeMesh('arch_vert_kanji_edge_neon', vSignEdgeGeo, matNeonAlt, false);
        vSignEdge.position.set(vSignX + vSignW * 0.5 + 0.02 * S, vSignY, 0);
        animGroup.add(vSignEdge);
        vSignEdgeGeo.dispose();

        const matVertKanji = makeCanvasDecal('mat_arch_vert_kanji', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.kanjiBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = neonAltHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = neonMainHex;
            ctx2d.font = 'bold 88px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            const glyphs = ['新', '東', '京', '区'];
            for (let i = 0; i < glyphs.length; i++) {
                ctx2d.fillText(glyphs[i], w * 0.5, 92 + i * 108, w - 36);
            }
        }, {
            width: 192, height: 512, roughness: 0.18, metalness: 0.06,
            dayEmissive: neonAltHex, dayEmissiveIntensity: 0.42,
            nightEmissive: neonAltHex, nightEmissiveIntensity: 1.55
        });
        mountSurfaceDecal('arch_vert_kanji_front', vSignBox, matVertKanji, [vSignW * 0.86, vSignH * 0.92], {
            face: '+z', surfaceOffset: 0.010 * S, parent: animGroup
        });
        mountSurfaceDecal('arch_vert_kanji_back', vSignBox, matVertKanji, [vSignW * 0.86, vSignH * 0.92], {
            face: '-z', surfaceOffset: 0.010 * S, parent: animGroup
        });

        // Asymmetric Roof Sensor & Relay Dish Mast on Right Wing
        const mastBaseX = rightX - 0.32 * S;
        const mastBaseY = L.upperBeamY + L.upperBeamH + 0.04 * S;
        const mastBase = makeMesh('arch_sensor_mast_base', makeRoundedBox(0.38 * S, 0.22 * S, 0.38 * S, 0.04 * S, 2, 2.4), matTrim);
        mastBase.position.set(mastBaseX, mastBaseY + 0.08 * S, -0.10 * S);
        animGroup.add(mastBase);

        makeStrutBetween('arch_sensor_mast_pole', [mastBaseX, mastBaseY + 0.14 * S, -0.10 * S], [mastBaseX, mastBaseY + 1.24 * S, -0.10 * S], 0.042 * S, matHardware, { parent: animGroup, embed: 0.03 * S });

        const rDish = 0.28 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [rDish * 0.55, 0.03 * S], [rDish, 0.11 * S], [rDish * 0.96, 0.13 * S], [0, 0.04 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('arch_relay_dish', dishGeo, matTrim));
        dish.position.set(mastBaseX + 0.10 * S, mastBaseY + 0.88 * S, 0.04 * S);
        dish.rotation.set(0.65, 0.38, -0.25);
        animGroup.add(dish);
        dishGeo.dispose();

        const beaconTop = makeMesh('arch_mast_beacon', new THREE.SphereGeometry(0.075 * S, 10, 8), matNeonMain, false);
        beaconTop.position.set(mastBaseX, mastBaseY + 1.28 * S, -0.10 * S);
        animGroup.add(beaconTop);
    }

    // 8. Structure Knob B: Upper Cyber-Gantry Crest Truss, Top Cooling Vents & Hanging Cyber Lanterns
    if (hasUpperTruss) {
        const crestBaseY = L.upperBeamY + L.upperBeamH + 0.02 * S;
        const crestW = L.signW + 0.85 * S;
        const crestH = 0.62 * S;

        const crestTopBar = markNamedPart(makeMesh('arch_gantry_crest_bar', bakeConvexEdgeHighlight(makeRoundedBox(crestW, 0.18 * S, 0.44 * S, 0.04 * S, 2, smoothVal)), matTrim));
        crestTopBar.position.set(0, crestBaseY + crestH, 0);
        animGroup.add(crestTopBar);

        const crestFinGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.32 * S, 0.03 * S, 1, 2.4);
        for (let fi = -2; fi <= 2; fi++) {
            const fx = fi * (crestW * 0.20);
            makeStrutBetween(
                `arch_crest_post_${fi + 3}`,
                [fx, crestBaseY - 0.04 * S, 0],
                [fx, crestBaseY + crestH, 0],
                0.048 * S, matHardware, { parent: animGroup, embed: 0.04 * S }
            );
            const fin = makeMesh(`arch_top_cooling_fin_${fi + 3}`, crestFinGeo, matHull);
            fin.position.set(fx, crestBaseY + crestH + 0.16 * S, 0);
            animGroup.add(fin);
        }
        crestFinGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `arch_crest_diag_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (crestW * 0.40), crestBaseY + crestH - 0.02 * S, 0],
                [sgn * (crestW * 0.56), crestBaseY - 0.02 * S, 0],
                0.042 * S, matTrim, { parent: animGroup, embed: 0.04 * S }
            );
        }

        // Hanging Neon Paper-Tech Lanterns under the Lower Beam
        const rLantern = 0.19 * S;
        const lanternBodyGeo = makeLatheProfile([
            [0, -0.26 * S], [rLantern * 0.52, -0.24 * S], [rLantern, -0.10 * S],
            [rLantern, 0.10 * S], [rLantern * 0.52, 0.24 * S], [0, 0.26 * S]
        ], 12);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.62, 0], [rLantern * 0.56, 0.06 * S], [0, 0.07 * S]
        ], 12);
        const lanternGlassGeo = makeLatheProfile([
            [0, -0.28 * S], [rLantern * 1.12, -0.11 * S], [rLantern * 1.12, 0.11 * S], [0, 0.28 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * (L.halfSpan - L.pillarW * 0.5 - 0.72 * S);
            const ly = L.lowerBeamY - L.lowerBeamH * 0.5 - 0.44 * S;

            makeStrutBetween(
                `arch_lantern_cord_${tag}`,
                [lx, L.lowerBeamY - L.lowerBeamH * 0.5 + 0.02 * S, 0],
                [lx, ly + 0.24 * S, 0],
                0.018 * S, matHardware, { parent: animGroup, embed: 0.02 * S }
            );
            const lCore = markNamedPart(makeMesh(`arch_cyber_lantern_${tag}`, lanternBodyGeo, matNeonMain, false));
            lCore.position.set(lx, ly, 0);
            const lCapTop = makeMesh(`arch_lantern_cap_t_${tag}`, lanternCapGeo, matHardware);
            lCapTop.position.set(lx, ly + 0.22 * S, 0);
            const lCapBot = makeMesh(`arch_lantern_cap_b_${tag}`, lanternCapGeo, matHardware);
            lCapBot.position.set(lx, ly - 0.22 * S, 0);
            lCapBot.rotation.x = Math.PI;
            const lShell = makeMesh(`arch_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
            lShell.position.set(lx, ly, 0);
            animGroup.add(lCore, lCapTop, lCapBot, lShell);
        }
        lanternBodyGeo.dispose();
        lanternCapGeo.dispose();
        lanternGlassGeo.dispose();
    }

    // 9. Standard Sockets & Open-Archway Analytical Colliders (3 Boxes: Left, Right, Overhead Span)
    addSocket('front_entry', animGroup, [0, 0, L.pillarD * 0.5 + 0.60 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.topCapY + 0.10 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.halfSpan - L.pillarW * 0.5 - 0.04 * S, L.plinthH + 1.80 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    const pillarColH = L.plinthH + L.pillarH;
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup,
        center: [L.halfSpan, pillarColH * 0.5, 0],
        halfExtents: [L.plinthW * 0.52, pillarColH * 0.5, L.plinthD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup,
        center: [-L.halfSpan, pillarColH * 0.5, 0],
        halfExtents: [L.plinthW * 0.52, pillarColH * 0.5, L.plinthD * 0.52],
        layer: 'architecture'
    });
    const spanTopMinY = L.lowerBeamY - L.lowerBeamH * 0.5;
    const spanTopH = L.topCapY - spanTopMinY;
    addCollider({
        name: 'col_arch_overhead_span', type: 'box', parentNode: animGroup,
        center: [0, spanTopMinY + spanTopH * 0.5, 0],
        halfExtents: [upperHalfW, spanTopH * 0.5, L.upperBeamD * 0.56],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}