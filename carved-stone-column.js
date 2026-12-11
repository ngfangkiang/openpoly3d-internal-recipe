// Asset: carved_stone_column | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Architectural fluted classical column with selectable Ionic/Doric/Corinthian capitals,
// stepped plinth, carved meander plaque, spiraling ivy vine, and asymmetric bronze brazier.

export const meta = {
    id: 'carved_stone_column',
    name: 'Carved Stone Column',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_pillar', 'top_stackable', 'night_brazier', 'equippable_sockets'],
    sceneTags: ['column', 'pillar', 'stone', 'carved', 'greco_roman', 'temple', 'ruin', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_marble', options: ['pentelic_marble', 'weathered_travertine', 'obsidian_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.4 },
        capitalStyle: { type: 'select', group: 'structure', default: 'ionic_volute', options: ['ionic_volute', 'doric_echinus', 'corinthian_acanthus'] },
        hasIvyAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pentelic Ionic Column',
            values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 4.2, capitalStyle: 'ionic_volute', hasIvyAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Doric Pillar',
            values: { colorway: 'weathered_travertine', accentColor: '', columnHeight: 3.0, capitalStyle: 'doric_echinus', hasIvyAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Corinthian Temple',
            values: { colorway: 'pentelic_marble', accentColor: '', columnHeight: 5.4, capitalStyle: 'corinthian_acanthus', hasIvyAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Obsidian Brazier Night',
            values: { colorway: 'obsidian_temple', accentColor: '#FF9E2C', columnHeight: 4.6, capitalStyle: 'ionic_volute', hasIvyAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Corinthian Ruin',
            values: { colorway: 'weathered_travertine', accentColor: '#D4A24C', columnHeight: 3.8, capitalStyle: 'corinthian_acanthus', hasIvyAndBrazier: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['marble_temple_arch', 'roman_stone_brazier', 'laurel_plinth_statue', 'ancient_amphora_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_marble', 'weathered_travertine', 'obsidian_temple'], 'pentelic_marble');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 3.0, 5.4, 4.2);
    const capitalStyle = pick(options.capitalStyle, ['ionic_volute', 'doric_echinus', 'corinthian_acanthus'], 'ionic_volute');
    const hasIvyAndBrazier = options.hasIvyAndBrazier !== undefined ? Boolean(options.hasIvyAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, capitalStyle, hasIvyAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pentelic_marble: {
            stone: '#E8E2D5', trim: '#CFC6B4', accentStone: '#B8AD98',
            bronze: '#C89848', ivy: '#4E9442', flame: '#FF9E2C', plaqueBg: '#5C5448'
        },
        weathered_travertine: {
            stone: '#D2BE9C', trim: '#B39B76', accentStone: '#967F5E',
            bronze: '#A87D3E', ivy: '#5A8F3E', flame: '#FF8C24', plaqueBg: '#4F4234'
        },
        obsidian_temple: {
            stone: '#525964', trim: '#3D434D', accentStone: '#6A7382',
            bronze: '#D4A24C', ivy: '#3B7D4E', flame: '#FF9E2C', plaqueBg: '#2A2F38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_marble;
    const flameHex = resolveHex(accentColor, pal.flame);

    const totalH = columnHeight * S;
    const plinthLowerH = 0.28 * S;
    const plinthUpperH = 0.34 * S;
    const atticBaseH = 0.36 * S;
    const capitalH = (capitalStyle === 'corinthian_acanthus' ? 0.62 : capitalStyle === 'ionic_volute' ? 0.48 : 0.44) * S;
    const abacusLowerH = 0.14 * S;
    const abacusUpperH = 0.16 * S;
    const shaftBaseY = plinthLowerH + plinthUpperH + atticBaseH - 0.04 * S;
    const shaftH = Math.max(1.2 * S, totalH - shaftBaseY - capitalH - abacusLowerH - abacusUpperH);
    const shaftTopY = shaftBaseY + shaftH;
    const capitalTopY = shaftTopY + capitalH;
    const topY = capitalTopY + abacusLowerH + abacusUpperH;

    const L = strictLayout({
        S,
        totalH,
        plinthLowerW: 1.48 * S,
        plinthLowerH,
        plinthUpperW: 1.18 * S,
        plinthUpperH,
        atticBaseH,
        rBase: 0.40 * S,
        rMid: 0.415 * S,
        rTop: 0.34 * S,
        shaftBaseY,
        shaftH,
        shaftTopY,
        capitalH,
        capitalTopY,
        abacusLowerW: 1.06 * S,
        abacusLowerH,
        abacusUpperW: 1.24 * S,
        abacusUpperH,
        topY
    });

    const evalShaftRadius = (y) => {
        const t = clamp((y - L.shaftBaseY) / L.shaftH, 0, 1, 0.5);
        const swell = Math.sin(t * Math.PI) * 0.024 * S;
        return L.rBase * (1 - t) + L.rTop * t + swell;
    };

    const matStone = makeMat('mat_col_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.topY]
    });
    const matTrim = makeMat('mat_col_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.topY]
    });
    const matAccentStone = makeMat('mat_col_accent_stone', 'stone_mineral', {
        color: pal.accentStone,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.topY]
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matIvy = makeMat('mat_col_ivy', 'primary_surface', {
        color: pal.ivy,
        roughness: 0.64,
        metalness: 0.02
    });
    const matFlame = makeMat('mat_col_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_marble;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_col_stone) matByName.mat_col_stone.color.set(p.stone);
        if (matByName.mat_col_trim) matByName.mat_col_trim.color.set(p.trim);
        if (matByName.mat_col_accent_stone) matByName.mat_col_accent_stone.color.set(p.accentStone);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_ivy) matByName.mat_col_ivy.color.set(p.ivy);
        if (matByName.mat_col_flame) {
            matByName.mat_col_flame.color.set(f);
            setDayEmissive(matByName.mat_col_flame, f, 0.35);
            setNightEmissive(matByName.mat_col_flame, f, 1.55);
        }
    });

    const segLathe = lodSeg(20, 12);

    // 1. Stepped Plinth & Corner Blocks
    const plinthLower = markNamedPart(makeMesh(
        'column_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerW, 0.045 * S, 2, 2.45)),
        matTrim
    ));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'column_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH + 0.02 * S, L.plinthUpperW, 0.04 * S, 2, 2.45, 0.96)),
        matStone
    ));
    plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthUpper);

    const cornerStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    const cornerOffset = L.plinthLowerW * 0.5 - 0.13 * S;
    let cIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            cIdx++;
            const cStop = makeMesh(`plinth_corner_block_${cIdx}`, cornerStopGeo, matAccentStone);
            cStop.position.set(sx * cornerOffset, L.plinthLowerH + 0.055 * S, sz * cornerOffset);
            animGroup.add(cStop);
        }
    }
    cornerStopGeo.dispose();

    // Front Carved Plaque & Rear Inscription Tablet
    const frontPlaque = markNamedPart(makeMesh(
        'column_frieze_plaque',
        makeRecessedPanel(0.56 * S, 0.24 * S, 0.07 * S, 0.045 * S, 0.03 * S, 0.012 * S),
        matAccentStone
    ));
    frontPlaque.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, L.plinthUpperW * 0.5 + 0.015 * S);
    animGroup.add(frontPlaque);

    const meanderMat = makeCanvasDecal('mat_col_meander_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.lineWidth = 6;
        const step = 48;
        for (let x = 44; x < w - 60; x += step) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 38);
            ctx2d.lineTo(x + 30, 38);
            ctx2d.lineTo(x + 30, 68);
            ctx2d.lineTo(x + 12, 68);
            ctx2d.lineTo(x + 12, 54);
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 38);
            ctx2d.lineTo(x + 30, h - 38);
            ctx2d.lineTo(x + 30, h - 68);
            ctx2d.lineTo(x + 12, h - 68);
            ctx2d.lineTo(x + 12, h - 54);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F2D078';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2D078';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IX', w * 0.5, h * 0.5 + 2, 38);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.24 });

    mountSurfaceDecal('column_meander_crest', frontPlaque, meanderMat, [0.44 * S, 0.14 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearTablet = makeMesh(
        'column_rear_tablet',
        makeRecessedPanel(0.46 * S, 0.20 * S, 0.06 * S, 0.04 * S, 0.025 * S, 0.01 * S, { upAxis: '-z' }),
        matAccentStone
    );
    rearTablet.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, -(L.plinthUpperW * 0.5 + 0.012 * S));
    animGroup.add(rearTablet);

    // 2. Attic Molded Base (Watertight Lathe)
    const baseY0 = L.plinthLowerH + L.plinthUpperH - 0.02 * S;
    const atticPts = [
        [0, 0],
        [0.54 * S, 0],
        [0.56 * S, 0.05 * S],
        [0.52 * S, 0.11 * S],
        [0.44 * S, 0.15 * S],
        [0.41 * S, 0.20 * S],
        [0.46 * S, 0.25 * S],
        [0.49 * S, 0.30 * S],
        [0.44 * S, 0.35 * S],
        [L.rBase * 1.02, L.atticBaseH + 0.02 * S],
        [0, L.atticBaseH + 0.02 * S]
    ];
    const atticBase = markNamedPart(makeMesh(
        'column_attic_base',
        makeLatheProfile(atticPts, segLathe, null, 45),
        matTrim
    ));
    atticBase.position.set(0, baseY0, 0);
    animGroup.add(atticBase);

    // 3. Entasis Shaft Core & Carved Fluting Ribs
    const shaftPts = [[0, 0]];
    const shaftSteps = 14;
    for (let i = 0; i <= shaftSteps; i++) {
        const t = i / shaftSteps;
        const yLocal = t * L.shaftH;
        let rVal = evalShaftRadius(L.shaftBaseY + yLocal);
        // Subtle carved masonry drum seams at 1/3 and 2/3 height
        if (Math.abs(t - 0.33) < 0.025 || Math.abs(t - 0.67) < 0.025) {
            rVal -= 0.016 * S;
        }
        shaftPts.push([rVal, yLocal]);
    }
    shaftPts.push([0, L.shaftH]);

    const shaftCore = markNamedPart(makeMesh(
        'column_shaft_core',
        makeLatheProfile(shaftPts, segLathe, null, 50),
        matStone
    ));
    shaftCore.position.set(0, L.shaftBaseY, 0);
    animGroup.add(shaftCore);

    // 12 Carved Vertical Fluting Ribs following entasis taper
    const fluteCount = 12;
    const fluteH = L.shaftH - 0.18 * S;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, fluteH, 0.072 * S, 0.022 * S, 1, 2.5, L.rTop / L.rBase));
    const fluteMidY = L.shaftBaseY + L.shaftH * 0.5;
    const rFluteOrbit = (L.rBase + L.rTop) * 0.5 - 0.008 * S;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const rib = makeMesh(`shaft_flute_rib_${i + 1}`, fluteGeo, matTrim);
        rib.position.set(Math.sin(ang) * rFluteOrbit, fluteMidY, Math.cos(ang) * rFluteOrbit);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    fluteGeo.dispose();

    // Mid-shaft bronze collar & 4 cardinal carved diamond bosses
    const midBandY = L.shaftBaseY + L.shaftH * 0.5;
    const rMidBand = evalShaftRadius(midBandY) + 0.032 * S;
    const collarPts = [
        [0, -0.055 * S],
        [rMidBand - 0.02 * S, -0.055 * S],
        [rMidBand + 0.018 * S, -0.022 * S],
        [rMidBand + 0.018 * S, 0.022 * S],
        [rMidBand - 0.02 * S, 0.055 * S],
        [0, 0.055 * S]
    ];
    const midCollar = markNamedPart(makeMesh('shaft_bronze_collar', makeLatheProfile(collarPts, segLathe, null, 40), matBronze));
    midCollar.position.set(0, midBandY, 0);
    animGroup.add(midCollar);

    const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0.075 * S], [0.06 * S, 0], [0, -0.075 * S], [-0.06 * S, 0]],
        0.045 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.01 * S }
    ));
    for (let b = 0; b < 4; b++) {
        const ang = b * Math.PI * 0.5;
        const boss = makeMesh(`shaft_relief_boss_${b + 1}`, bossGeo, matBronze);
        boss.position.set(Math.sin(ang) * (rMidBand + 0.012 * S), midBandY, Math.cos(ang) * (rMidBand + 0.012 * S));
        boss.rotation.y = ang;
        animGroup.add(boss);
    }
    bossGeo.dispose();

    // Astragal Necking Ring at shaft top
    const astragalPts = [
        [0, -0.04 * S],
        [L.rTop * 1.06, -0.04 * S],
        [L.rTop * 1.18, 0],
        [L.rTop * 1.18, 0.04 * S],
        [L.rTop * 1.04, 0.08 * S],
        [0, 0.08 * S]
    ];
    const astragal = markNamedPart(makeMesh('column_astragal_ring', makeLatheProfile(astragalPts, segLathe, null, 45), matBronze));
    astragal.position.set(0, L.shaftTopY - 0.02 * S, 0);
    animGroup.add(astragal);

    // 4. Sculpted Capital (Structure Knob: ionic_volute | doric_echinus | corinthian_acanthus)
    if (capitalStyle === 'ionic_volute') {
        const echinusPts = [
            [0, 0],
            [L.rTop * 1.04, 0],
            [L.rTop * 1.24, L.capitalH * 0.35],
            [L.rTop * 1.38, L.capitalH * 0.72],
            [L.rTop * 1.32, L.capitalH + 0.02 * S],
            [0, L.capitalH + 0.02 * S]
        ];
        const echinus = markNamedPart(makeMesh('capital_ionic_echinus', makeLatheProfile(echinusPts, segLathe, null, 45), matStone));
        echinus.position.set(0, L.shaftTopY, 0);
        animGroup.add(echinus);

        const volutePts = [];
        const vSteps = 12;
        const rScroll = 0.21 * S;
        for (let k = 0; k < vSteps; k++) {
            const a = (k / vSteps) * Math.PI * 2;
            const rWave = rScroll * (1 + 0.08 * Math.cos(a * 2));
            volutePts.push([Math.cos(a) * rWave, Math.sin(a) * rWave]);
        }
        const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(volutePts, 0.78 * S, 0.028 * S, { axis: 'z', cornerRadius: 0.02 * S }));
        const eyeGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1, scaleY: 1, scaleZ: 0.6 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vol = markNamedPart(makeMesh(`ionic_volute_${tag}`, bolsterGeo, matTrim));
            vol.position.set(sgn * 0.44 * S, L.shaftTopY + L.capitalH * 0.56, 0);
            animGroup.add(vol);

            for (const sz of [-1, 1]) {
                const eye = makeMesh(`ionic_volute_eye_${tag}_${sz > 0 ? 'f' : 'b'}`, eyeGeo, matBronze);
                eye.position.set(sgn * 0.44 * S, L.shaftTopY + L.capitalH * 0.56, sz * 0.405 * S);
                animGroup.add(eye);
            }
        }
        bolsterGeo.dispose();
        eyeGeo.dispose();

        const volBridge = makeMesh('ionic_volute_bridge', makeRoundedBox(0.92 * S, 0.16 * S, 0.74 * S, 0.03 * S, 2, 2.4), matStone);
        volBridge.position.set(0, L.shaftTopY + L.capitalH * 0.72, 0);
        animGroup.add(volBridge);
    } else if (capitalStyle === 'doric_echinus') {
        const doricPts = [
            [0, 0],
            [L.rTop * 1.05, 0],
            [L.rTop * 1.14, L.capitalH * 0.22],
            [L.rTop * 1.38, L.capitalH * 0.56],
            [L.rTop * 1.54, L.capitalH * 0.88],
            [L.rTop * 1.50, L.capitalH + 0.02 * S],
            [0, L.capitalH + 0.02 * S]
        ];
        const doricEchinus = markNamedPart(makeMesh('capital_doric_echinus', makeLatheProfile(doricPts, segLathe, null, 45), matStone));
        doricEchinus.position.set(0, L.shaftTopY, 0);
        animGroup.add(doricEchinus);

        for (let r = 0; r < 3; r++) {
            const ry = L.shaftTopY + (0.06 + r * 0.055) * S;
            const rAnn = L.rTop * (1.08 + r * 0.06);
            const annPts = [[0, -0.016 * S], [rAnn, -0.016 * S], [rAnn + 0.02 * S, 0], [rAnn, 0.016 * S], [0, 0.016 * S]];
            const ann = makeMesh(`doric_annulet_${r + 1}`, makeLatheProfile(annPts, segLathe, null, 40), matTrim);
            ann.position.set(0, ry, 0);
            animGroup.add(ann);
        }

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5));
        let dc = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                dc++;
                const cl = makeMesh(`doric_abacus_clamp_${dc}`, clampGeo, matBronze);
                cl.position.set(sx * (L.abacusLowerW * 0.45), L.capitalTopY + L.abacusLowerH * 0.5, sz * (L.abacusLowerW * 0.45));
                animGroup.add(cl);
            }
        }
        clampGeo.dispose();
    } else {
        // Corinthian Acanthus Capital
        const bellPts = [
            [0, 0],
            [L.rTop * 1.02, 0],
            [L.rTop * 1.12, L.capitalH * 0.35],
            [L.rTop * 1.32, L.capitalH * 0.72],
            [L.rTop * 1.48, L.capitalH + 0.02 * S],
            [0, L.capitalH + 0.02 * S]
        ];
        const kalathos = markNamedPart(makeMesh('capital_corinthian_bell', makeLatheProfile(bellPts, segLathe, null, 45), matStone));
        kalathos.position.set(0, L.shaftTopY, 0);
        animGroup.add(kalathos);

        const leafGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.24 * S, 0.36 * S, 0.042 * S, 0.22, -0.32, { segX: 5, segY: 6, oval: 0.78 }));
        for (let i = 0; i < 8; i++) {
            const tier = i < 4 ? 0 : 1;
            const ang = (i % 4) * Math.PI * 0.5 + (tier === 1 ? Math.PI * 0.25 : 0);
            const ly = L.shaftTopY + (tier === 0 ? 0.22 : 0.40) * S;
            const rLeaf = L.rTop * (tier === 0 ? 1.14 : 1.28);
            const leaf = makeMesh(`acanthus_leaf_${i + 1}`, leafGeo, tier === 0 ? matTrim : matAccentStone);
            leaf.position.set(Math.sin(ang) * rLeaf, ly, Math.cos(ang) * rLeaf);
            leaf.rotation.y = ang;
            leaf.rotateX(tier === 0 ? 0.16 : 0.24);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const heliceGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1 });
        for (let h = 0; h < 4; h++) {
            const ang = h * Math.PI * 0.5 + Math.PI * 0.25;
            const hel = makeMesh(`corinthian_helice_${h + 1}`, heliceGeo, matBronze);
            hel.position.set(Math.sin(ang) * 0.56 * S, L.capitalTopY - 0.06 * S, Math.cos(ang) * 0.56 * S);
            animGroup.add(hel);
        }
        heliceGeo.dispose();
    }

    // 5. Stepped Two-Tier Abacus & Top-Down Rosette Detail
    const abacusLower = markNamedPart(makeMesh(
        'column_abacus_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusLowerW, L.abacusLowerH + 0.02 * S, L.abacusLowerW, 0.025 * S, 2, 2.5)),
        matTrim
    ));
    abacusLower.position.set(0, L.capitalTopY + L.abacusLowerH * 0.5 - 0.01 * S, 0);
    animGroup.add(abacusLower);

    const abacusUpper = markNamedPart(makeMesh(
        'column_abacus_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusUpperW, L.abacusUpperH + 0.02 * S, L.abacusUpperW, 0.035 * S, 2, 2.45)),
        matStone
    ));
    abacusUpper.position.set(0, L.capitalTopY + L.abacusLowerH + L.abacusUpperH * 0.5 - 0.01 * S, 0);
    animGroup.add(abacusUpper);

    const topRosette = makeMesh(
        'abacus_top_rosette',
        makeRecessedPanel(0.76 * S, 0.055 * S, 0.76 * S, 0.09 * S, 0.028 * S, 0.012 * S, { upAxis: '+y' }),
        matAccentStone
    );
    topRosette.position.set(0, L.topY + 0.01 * S, 0);
    animGroup.add(topRosette);

    const topCenterMedallion = makeMesh(
        'abacus_center_medallion',
        makeSmoothBlob(0.14 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.32, scaleZ: 1.0 }),
        matBronze
    );
    topCenterMedallion.position.set(0, L.topY + 0.018 * S, 0);
    animGroup.add(topCenterMedallion);

    // 6. Hero Asymmetric Accents: Spiraling Ivy Vine, Side Bronze Brazier & Plinth Rubble
    if (hasIvyAndBrazier) {
        const vineY0 = L.shaftBaseY + 0.14 * S;
        const vineY1 = L.shaftBaseY + L.shaftH * 0.72;
        const vineGeo = wrapRibbonOnSurface((y) => evalShaftRadius(y) + 0.026 * S, vineY0, vineY1, {
            turns: 1.65, samples: 28, thickness: 0.036 * S, width: 0.048 * S, embed: 0.008 * S, startDeg: 25, profile: 'round'
        });
        const vineMesh = markNamedPart(makeMesh('column_ivy_vine', vineGeo, matIvy));
        animGroup.add(vineMesh);

        const leafClusterGeo = makeSmoothBlob(0.11 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05 });
        const leafCount = 6;
        for (let k = 0; k < leafCount; k++) {
            const u = (k + 0.5) / leafCount;
            const ly = vineY0 + u * (vineY1 - vineY0);
            const ang = (25 * Math.PI) / 180 + u * 1.65 * Math.PI * 2;
            const rL = evalShaftRadius(ly) + 0.045 * S;
            const cluster = makeMesh(`ivy_leaf_cluster_${k + 1}`, leafClusterGeo, matIvy);
            cluster.position.set(Math.sin(ang) * rL, ly, Math.cos(ang) * rL);
            cluster.rotation.set((rand() - 0.5) * 0.3, ang, (rand() - 0.5) * 0.3);
            animGroup.add(cluster);
        }
        leafClusterGeo.dispose();

        // Asymmetric Bronze Wall Brazier on +X / +Z side
        const brazY = L.shaftBaseY + L.shaftH * 0.64;
        const brazAng = Math.PI * 0.32;
        const rBrazHost = evalShaftRadius(brazY);
        const bx0 = Math.sin(brazAng) * (rBrazHost - 0.02 * S);
        const bz0 = Math.cos(brazAng) * (rBrazHost - 0.02 * S);
        const bx1 = Math.sin(brazAng) * (rBrazHost + 0.34 * S);
        const bz1 = Math.cos(brazAng) * (rBrazHost + 0.34 * S);

        makeStrutBetween('brazier_arm_upper', [bx0, brazY, bz0], [bx1, brazY + 0.05 * S, bz1], 0.028 * S, matBronze, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('brazier_arm_brace', [bx0, brazY - 0.24 * S, bz0], [bx1, brazY + 0.02 * S, bz1], 0.022 * S, matBronze, { parent: animGroup, embed: 0.025 * S });

        const bowlPts = [
            [0, 0],
            [0.06 * S, 0.01 * S],
            [0.14 * S, 0.06 * S],
            [0.19 * S, 0.14 * S],
            [0.16 * S, 0.15 * S],
            [0.12 * S, 0.09 * S],
            [0, 0.08 * S]
        ];
        const brazBowl = markNamedPart(makeMesh('column_brazier_bowl', makeLatheProfile(bowlPts, lodSeg(14, 10), null, 45), matBronze));
        brazBowl.position.set(bx1, brazY + 0.03 * S, bz1);
        animGroup.add(brazBowl);

        const brazFlame = markNamedPart(makeMesh('column_brazier_flame', makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)), matFlame, false));
        brazFlame.scale.set(0.85, 1.45, 0.85);
        brazFlame.position.set(bx1, brazY + 0.22 * S, bz1);
        animGroup.add(brazFlame);

        // Grounded Fallen Stone Fragment & Moss Cushion strictly inside lower plinth footprint
        const rubStone = makeMesh('plinth_rubble_stone', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.20 * S, 0.03 * S, 1, 2.4)), matAccentStone);
        rubStone.position.set(-0.50 * S, L.plinthLowerH + 0.065 * S, 0.44 * S);
        rubStone.rotation.set(0.04, 0.42, -0.05);
        animGroup.add(rubStone);

        const mossPatch = makeMesh('plinth_moss_tuft', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.1 }), matIvy);
        mossPatch.position.set(0.46 * S, L.plinthLowerH + 0.045 * S, 0.46 * S);
        animGroup.add(mossPatch);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthLowerH, L.plinthLowerW * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topY + 0.035 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.shaftBaseY + L.shaftH * 0.65, evalShaftRadius(L.shaftBaseY + L.shaftH * 0.65) + 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthLower, { name: 'col_column_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_column_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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