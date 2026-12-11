// Asset: curved_marble_colonnade | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Curved Greco-Roman exedra marble colonnade with 3-tier stepped crepidoma,
// entasis columns, sculpted entablature, mosaic courtyard apron, and optional tripod braziers.

export const meta = {
    id: 'curved_marble_colonnade',
    name: 'Curved Marble Colonnade',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['greco_roman', 'colonnade', 'marble', 'classical', 'architecture', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pentelic_gold', options: ['pentelic_gold', 'carrara_azure', 'travertine_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        arcSpanDeg: { type: 'number', group: 'proportion', default: 135, min: 105, max: 165, step: 15 },
        columnCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pentelic Gold Exedra',
            values: { colorway: 'pentelic_gold', accentColor: '', arcSpanDeg: 135, columnCount: 7, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travertine Arc',
            values: { colorway: 'travertine_bronze', accentColor: '', arcSpanDeg: 105, columnCount: 5, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Stoa',
            values: { colorway: 'pentelic_gold', accentColor: '', arcSpanDeg: 165, columnCount: 9, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Torchlit Aegean Sanctuary',
            values: { colorway: 'carrara_azure', accentColor: '#FF9E2C', arcSpanDeg: 150, columnCount: 7, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Nine-Column Ruin',
            values: { colorway: 'carrara_azure', accentColor: '#D4A24C', arcSpanDeg: 120, columnCount: 9, hasBraziersAndBanner: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['greco_roman_marble_temple', 'greco_roman_civic_fountain', 'greco_roman_statue_plinth', 'greco_roman_olive_grove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pentelic_gold', 'carrara_azure', 'travertine_bronze'], 'pentelic_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const arcSpanDeg = clamp(options.arcSpanDeg, 105, 165, 135);
    const columnCountRaw = clampInt(options.columnCount, 5, 9, 7);
    const columnCount = columnCountRaw % 2 === 0 ? columnCountRaw + 1 : columnCountRaw;
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, arcSpanDeg, columnCount, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pentelic_gold: {
            marble: '#F2ECE1',
            marbleShade: '#DDD4C4',
            stoneDark: '#8D877D',
            roof: '#B85A3A',
            bronze: '#D4A24C',
            banner: '#A82E3A',
            foliage: '#4E7C44',
            glow: '#FF9E2C'
        },
        carrara_azure: {
            marble: '#F4F6F9',
            marbleShade: '#D4DCE6',
            stoneDark: '#697482',
            roof: '#355D8A',
            bronze: '#C9B178',
            banner: '#2A5896',
            foliage: '#3F7652',
            glow: '#FFAE42'
        },
        travertine_bronze: {
            marble: '#E5D3B3',
            marbleShade: '#CBB48E',
            stoneDark: '#7C6D5A',
            roof: '#8A4F34',
            bronze: '#B88446',
            banner: '#7B342E',
            foliage: '#5A7A3E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pentelic_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfArcRad = (arcSpanDeg * Math.PI) / 360;
    const rArc = 3.15 * S;
    const centerZ = 1.45 * S;
    const step1H = 0.22 * S;
    const step2H = 0.20 * S;
    const step3H = 0.20 * S;
    const stylobateTopY = step1H + step2H + step3H;
    const colPlinthH = 0.14 * S;
    const colShaftH = 2.65 * S;
    const colAbacusH = 0.15 * S;
    const colTopY = stylobateTopY + colPlinthH + colShaftH + colAbacusH - 0.04 * S;
    const architraveH = 0.34 * S;
    const friezeH = 0.38 * S;
    const corniceH = 0.26 * S;
    const roofH = 0.38 * S;
    const entabBaseY = colTopY - 0.02 * S;
    const friezeBaseY = entabBaseY + architraveH;
    const corniceBaseY = friezeBaseY + friezeH;
    const roofBaseY = corniceBaseY + corniceH;
    const roofPeakY = roofBaseY + roofH;

    const L = strictLayout({
        S,
        arcSpanDeg,
        halfArcRad,
        columnCount,
        rArc,
        centerZ,
        step1H,
        step2H,
        step3H,
        stylobateTopY,
        apronH: 0.14 * S,
        rApron: 2.15 * S,
        colPlinthH,
        colShaftH,
        colAbacusH,
        colTopY,
        entabBaseY,
        architraveH,
        friezeBaseY,
        friezeH,
        corniceBaseY,
        corniceH,
        roofBaseY,
        roofH,
        roofPeakY,
        rColBase: 0.23 * S,
        rColTop: 0.185 * S
    });

    const matMarble = makeMat('mat_col_marble', 'stone_mineral', {
        color: pal.marble,
        roughness: 0.84,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matMarbleShade = makeMat('mat_col_marble_shade', 'stone_mineral', {
        color: pal.marbleShade,
        roughness: 0.86,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_col_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.88,
        metalness: 0.03,
        weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_col_roof', 'primary_surface', {
        color: pal.roof,
        roughness: 0.66,
        metalness: 0.05,
        microKind: 'roof_tiles'
    });
    const matBronze = makeMat('mat_col_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_col_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matFoliage = makeMat('mat_col_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: 0.82,
        metalness: 0.02
    });
    const matEmber = makeMat('mat_col_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pentelic_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_col_marble) matByName.mat_col_marble.color.set(p.marble);
        if (matByName.mat_col_marble_shade) matByName.mat_col_marble_shade.color.set(p.marbleShade);
        if (matByName.mat_col_stone_dark) matByName.mat_col_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_col_roof) matByName.mat_col_roof.color.set(p.roof);
        if (matByName.mat_col_bronze) matByName.mat_col_bronze.color.set(p.bronze);
        if (matByName.mat_col_banner) matByName.mat_col_banner.color.set(p.banner);
        if (matByName.mat_col_foliage) matByName.mat_col_foliage.color.set(p.foliage);
        if (matByName.mat_col_ember) {
            matByName.mat_col_ember.color.set(g);
            setDayEmissive(matByName.mat_col_ember, g, 0.28);
            setNightEmissive(matByName.mat_col_ember, g, 1.55);
        }
    });

    const evalArcPos = (theta, rad, y) => [rad * Math.sin(theta), y, L.centerZ - rad * Math.cos(theta)];
    const buildArcPath = (angStart, angEnd, rad, y, samples) => {
        const pts = [];
        for (let i = 0; i <= samples; i++) {
            const t = i / samples;
            const th = angStart + (angEnd - angStart) * t;
            pts.push(evalArcPos(th, rad, y));
        }
        return pts;
    };
    const makeChamferRectProfile = (halfH, halfW, ch) => [
        [-halfH, -halfW + ch],
        [-halfH, halfW - ch],
        [-halfH + ch, halfW],
        [halfH - ch, halfW],
        [halfH, halfW - ch],
        [halfH, -halfW + ch],
        [halfH - ch, -halfW],
        [-halfH + ch, -halfW]
    ];

    const arcSegs = lodSeg(22, 14);
    const pad1 = 0.14;
    const pad2 = 0.095;
    const pad3 = 0.055;

    const step1Path = buildArcPath(-L.halfArcRad - pad1, L.halfArcRad + pad1, L.rArc, L.step1H * 0.5, arcSegs);
    const step1Prof = makeChamferRectProfile(L.step1H * 0.5, 1.18 * S, 0.03 * S);
    const step1Geo = makeLoftSurface(step1Path, [{ t: 0, profile: step1Prof }, { t: 1, profile: step1Prof }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    const crepidoma1 = markNamedPart(makeMesh('colonnade_crepidoma_tier1', step1Geo, matStoneDark));
    animGroup.add(crepidoma1);
    step1Geo.dispose();

    const step2Path = buildArcPath(-L.halfArcRad - pad2, L.halfArcRad + pad2, L.rArc, L.step1H + L.step2H * 0.5, arcSegs);
    const step2Prof = makeChamferRectProfile(L.step2H * 0.5, 0.96 * S, 0.025 * S);
    const step2Geo = makeLoftSurface(step2Path, [{ t: 0, profile: step2Prof }, { t: 1, profile: step2Prof }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    const crepidoma2 = markNamedPart(makeMesh('colonnade_crepidoma_tier2', step2Geo, matMarbleShade));
    animGroup.add(crepidoma2);
    step2Geo.dispose();

    const step3Path = buildArcPath(-L.halfArcRad - pad3, L.halfArcRad + pad3, L.rArc, L.step1H + L.step2H + L.step3H * 0.5, arcSegs);
    const step3Prof = makeChamferRectProfile(L.step3H * 0.5, 0.74 * S, 0.024 * S);
    const step3Geo = bakeConvexEdgeHighlight(makeLoftSurface(step3Path, [{ t: 0, profile: step3Prof }, { t: 1, profile: step3Prof }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const stylobate = markNamedPart(makeMesh('colonnade_stylobate_deck', step3Geo, matMarble));
    animGroup.add(stylobate);
    step3Geo.dispose();

    const apronLathe = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron, L.apronH - 0.025 * S],
        [L.rApron - 0.04 * S, L.apronH],
        [0, L.apronH]
    ], lodSeg(18, 12));
    const courtyardApron = markNamedPart(makeMesh('colonnade_courtyard_apron', apronLathe, matMarbleShade));
    courtyardApron.position.set(0, 0, L.centerZ - L.rArc * 0.28);
    animGroup.add(courtyardApron);
    apronLathe.dispose();

    const mosaicMat = makeCanvasDecal('mat_col_mosaic_medallion', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        ctx2d.fillStyle = pal.marble;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.roof;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.bronze;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -rad * 0.14);
            ctx2d.lineTo(rad * 0.09, -rad * 0.36);
            ctx2d.lineTo(0, -rad * 0.64);
            ctx2d.lineTo(-rad * 0.09, -rad * 0.36);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }

        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.52, metalness: 0.12 });
    mountSurfaceDecal('colonnade_mosaic_decal', courtyardApron, mosaicMat, [L.rApron * 1.56, L.rApron * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const colSegs = lodSeg(12, 10);
    const colLatheGeo = makeLatheProfile([
        [0, 0],
        [L.rColBase * 1.24, 0],
        [L.rColBase * 1.28, 0.07 * S],
        [L.rColBase * 1.12, 0.14 * S],
        [L.rColBase * 1.20, 0.21 * S],
        [L.rColBase * 1.04, 0.28 * S],
        [L.rColBase * 1.00, 0.42 * S],
        [L.rColBase * 0.96, L.colShaftH * 0.38],
        [L.rColBase * 0.89, L.colShaftH * 0.72],
        [L.rColTop, L.colShaftH - 0.24 * S],
        [L.rColTop * 1.12, L.colShaftH - 0.19 * S],
        [L.rColTop * 1.04, L.colShaftH - 0.15 * S],
        [L.rColTop * 1.38, L.colShaftH - 0.04 * S],
        [L.rColTop * 1.44, L.colShaftH],
        [0, L.colShaftH]
    ], colSegs, null, 28);
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, L.colPlinthH, 0.62 * S, 0.03 * S, 2, 2.5));
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, L.colAbacusH, 0.60 * S, 0.03 * S, 2, 2.5));
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rColTop * 1.22, 0],
        [L.rColTop * 1.26, 0.045 * S],
        [L.rColTop * 1.20, 0.09 * S],
        [0, 0.09 * S]
    ], colSegs);
    const voluteGeo = makeLatheProfile([
        [0, -0.10 * S],
        [0.10 * S, -0.10 * S],
        [0.115 * S, 0],
        [0.10 * S, 0.10 * S],
        [0, 0.10 * S]
    ], lodSeg(10, 8));
    voluteGeo.rotateX(Math.PI * 0.5);

    const colAngles = [];
    const midIdx = Math.floor(L.columnCount * 0.5);
    for (let i = 0; i < L.columnCount; i++) {
        const u = i / (L.columnCount - 1);
        const theta = -L.halfArcRad + u * (2 * L.halfArcRad);
        colAngles.push(theta);
        const [cx, , cz] = evalArcPos(theta, L.rArc, 0);

        const cPlinth = makeMesh(`col_plinth_${i + 1}`, plinthGeo, matMarbleShade);
        cPlinth.position.set(cx, L.stylobateTopY + L.colPlinthH * 0.5 - 0.02 * S, cz);
        cPlinth.rotation.y = -theta;
        animGroup.add(cPlinth);

        const cShaft = markNamedPart(makeMesh(`col_shaft_${i + 1}`, colLatheGeo, matMarble));
        cShaft.position.set(cx, L.stylobateTopY + L.colPlinthH - 0.03 * S, cz);
        cShaft.rotation.y = -theta;
        animGroup.add(cShaft);

        const cAbacus = makeMesh(`col_abacus_${i + 1}`, abacusGeo, matMarbleShade);
        cAbacus.position.set(cx, L.stylobateTopY + L.colPlinthH + L.colShaftH + L.colAbacusH * 0.5 - 0.04 * S, cz);
        cAbacus.rotation.y = -theta;
        animGroup.add(cAbacus);

        if (i === 0 || i === L.columnCount - 1 || i === midIdx) {
            const collar = makeMesh(`col_gilded_collar_${i + 1}`, collarGeo, matBronze);
            collar.position.set(cx, L.stylobateTopY + L.colPlinthH + L.colShaftH - 0.24 * S, cz);
            animGroup.add(collar);

            const tangentX = Math.cos(theta);
            const tangentZ = Math.sin(theta);
            for (const sgn of [-1, 1]) {
                const vol = makeMesh(`col_volute_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, voluteGeo, matBronze);
                vol.position.set(
                    cx + tangentX * sgn * 0.24 * S,
                    L.stylobateTopY + L.colPlinthH + L.colShaftH - 0.06 * S,
                    cz + tangentZ * sgn * 0.24 * S
                );
                vol.rotation.y = -theta;
                animGroup.add(vol);
            }
        }
    }
    plinthGeo.dispose();
    colLatheGeo.dispose();
    abacusGeo.dispose();
    collarGeo.dispose();
    voluteGeo.dispose();

    const archPad = 0.06;
    const archPath = buildArcPath(-L.halfArcRad - archPad, L.halfArcRad + archPad, L.rArc, L.entabBaseY + L.architraveH * 0.5, arcSegs);
    const archProf = makeChamferRectProfile(L.architraveH * 0.5, 0.44 * S, 0.025 * S);
    const archGeo = bakeConvexEdgeHighlight(makeLoftSurface(archPath, [{ t: 0, profile: archProf }, { t: 1, profile: archProf }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const architrave = markNamedPart(makeMesh('colonnade_architrave', archGeo, matMarble));
    animGroup.add(architrave);
    archGeo.dispose();

    const friezePath = buildArcPath(-L.halfArcRad - archPad + 0.008, L.halfArcRad + archPad - 0.008, L.rArc, L.friezeBaseY + L.friezeH * 0.5, arcSegs);
    const friezeProf = makeChamferRectProfile(L.friezeH * 0.5, 0.39 * S, 0.02 * S);
    const friezeGeo = makeLoftSurface(friezePath, [{ t: 0, profile: friezeProf }, { t: 1, profile: friezeProf }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    const frieze = markNamedPart(makeMesh('colonnade_frieze', friezeGeo, matMarbleShade));
    animGroup.add(frieze);
    friezeGeo.dispose();

    const trigGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.friezeH - 0.06 * S, 0.08 * S, 0.018 * S, 1, 2.5));
    const rosetteGeo = new THREE.CylinderGeometry(0.085 * S, 0.095 * S, 0.055 * S, 8);
    rosetteGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.columnCount; i++) {
        const th = colAngles[i];
        for (const radialSgn of [-1, 1]) {
            const rad = L.rArc + radialSgn * 0.40 * S;
            const [tx, , tz] = evalArcPos(th, rad, 0);
            const trig = makeMesh(`frieze_triglyph_${i + 1}_${radialSgn > 0 ? 'out' : 'in'}`, trigGeo, matMarble);
            trig.position.set(tx, L.friezeBaseY + L.friezeH * 0.5, tz);
            trig.rotation.y = -th;
            animGroup.add(trig);
        }
        if (i < L.columnCount - 1) {
            const thMid = (colAngles[i] + colAngles[i + 1]) * 0.5;
            for (const radialSgn of [-1, 1]) {
                const rad = L.rArc + radialSgn * 0.40 * S;
                const [rx, , rz] = evalArcPos(thMid, rad, 0);
                const ros = makeMesh(`frieze_rosette_${i + 1}_${radialSgn > 0 ? 'out' : 'in'}`, rosetteGeo, matBronze);
                ros.position.set(rx, L.friezeBaseY + L.friezeH * 0.5, rz);
                ros.rotation.y = -thMid;
                animGroup.add(ros);
            }
        }
    }
    trigGeo.dispose();
    rosetteGeo.dispose();

    const cornPad = 0.085;
    const cornPath = buildArcPath(-L.halfArcRad - cornPad, L.halfArcRad + cornPad, L.rArc, L.corniceBaseY + L.corniceH * 0.5, arcSegs);
    const cornProf = makeChamferRectProfile(L.corniceH * 0.5, 0.62 * S, 0.032 * S);
    const cornGeo = bakeConvexEdgeHighlight(makeLoftSurface(cornPath, [{ t: 0, profile: cornProf }, { t: 1, profile: cornProf }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    }));
    const cornice = markNamedPart(makeMesh('colonnade_cornice', cornGeo, matMarble));
    animGroup.add(cornice);
    cornGeo.dispose();

    const roofPath = buildArcPath(-L.halfArcRad - cornPad + 0.01, L.halfArcRad + cornPad - 0.01, L.rArc, L.roofBaseY + L.roofH * 0.42, arcSegs);
    const roofProf = [
        [-L.roofH * 0.42, -0.58 * S],
        [-L.roofH * 0.42, 0.58 * S],
        [-L.roofH * 0.20, 0.54 * S],
        [L.roofH * 0.58, 0.08 * S],
        [L.roofH * 0.58, -0.08 * S],
        [-L.roofH * 0.20, -0.54 * S]
    ];
    const roofGeo = makeLoftSurface(roofPath, [{ t: 0, profile: roofProf }, { t: 1, profile: roofProf }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    const roofCap = markNamedPart(makeMesh('colonnade_tiled_roof', roofGeo, matRoof));
    animGroup.add(roofCap);
    roofGeo.dispose();

    const ridgePath = buildArcPath(-L.halfArcRad - cornPad + 0.02, L.halfArcRad + cornPad - 0.02, L.rArc, L.roofPeakY + 0.04 * S, arcSegs);
    const ridgeProf = makeChamferRectProfile(0.065 * S, 0.11 * S, 0.018 * S);
    const ridgeGeo = makeLoftSurface(ridgePath, [{ t: 0, profile: ridgeProf }, { t: 1, profile: ridgeProf }], {
        tubularSeg: arcSegs, normalHint: [0, 1, 0], smoothCapNormals: false
    });
    animGroup.add(makeMesh('colonnade_ridge_crest', ridgeGeo, matBronze));
    ridgeGeo.dispose();

    const acroGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.14 * S, 0.12 * S],
        [0.20 * S, 0.28 * S],
        [0.11 * S, 0.48 * S],
        [0.04 * S, 0.62 * S],
        [0, 0.66 * S]
    ], lodSeg(10, 8));
    for (const [ai, aTheta] of [[1, 0], [2, -L.halfArcRad], [3, L.halfArcRad]]) {
        const [ax, , az] = evalArcPos(aTheta, L.rArc, 0);
        const acro = markNamedPart(makeMesh(`colonnade_acroterion_${ai}`, acroGeo, matBronze));
        acro.position.set(ax, L.roofPeakY + 0.04 * S, az);
        animGroup.add(acro);
    }
    acroGeo.dispose();

    const parapetH = 0.58 * S;
    const parapetRad = L.rArc + 0.36 * S;
    const paraProf = makeChamferRectProfile(parapetH * 0.5, 0.11 * S, 0.02 * S);
    const copeProf = makeChamferRectProfile(0.055 * S, 0.16 * S, 0.016 * S);
    const wingSpans = [
        ['l', colAngles[0] + 0.04, colAngles[midIdx - 1] - 0.04],
        ['r', colAngles[midIdx + 1] + 0.04, colAngles[L.columnCount - 1] - 0.04]
    ];
    for (const [tag, a0, a1] of wingSpans) {
        if (a1 <= a0 + 0.04) continue;
        const pPath = buildArcPath(a0, a1, parapetRad, L.stylobateTopY + parapetH * 0.5 - 0.02 * S, lodSeg(10, 8));
        const pGeo = makeLoftSurface(pPath, [{ t: 0, profile: paraProf }, { t: 1, profile: paraProf }], {
            tubularSeg: lodSeg(10, 8), normalHint: [0, 1, 0], smoothCapNormals: false
        });
        animGroup.add(markNamedPart(makeMesh(`colonnade_parapet_${tag}`, pGeo, matMarbleShade)));
        pGeo.dispose();

        const cPath = buildArcPath(a0 - 0.01, a1 + 0.01, parapetRad, L.stylobateTopY + parapetH + 0.025 * S, lodSeg(10, 8));
        const cGeo = bakeConvexEdgeHighlight(makeLoftSurface(cPath, [{ t: 0, profile: copeProf }, { t: 1, profile: copeProf }], {
            tubularSeg: lodSeg(10, 8), normalHint: [0, 1, 0], smoothCapNormals: false
        }));
        animGroup.add(makeMesh(`colonnade_parapet_coping_${tag}`, cGeo, matMarble));
        cGeo.dispose();
    }

    const steleX = 1.02 * S;
    const steleZ = L.centerZ - L.rArc * 0.14;
    const steleBase = makeMesh('dedication_stele_base', makeRoundedBox(0.68 * S, 0.22 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStoneDark);
    steleBase.position.set(steleX, L.apronH + 0.09 * S, steleZ);
    steleBase.rotation.y = -0.32;
    const steleBody = markNamedPart(makeMesh('dedication_stele_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 1.08 * S, 0.22 * S, 0.03 * S, 2, 2.5, 0.92)), matMarble));
    steleBody.position.set(steleX, L.apronH + 0.70 * S, steleZ);
    steleBody.rotation.y = -0.32;
    const steleCap = makeMesh('dedication_stele_pediment', makeRoundedBox(0.64 * S, 0.14 * S, 0.28 * S, 0.03 * S, 2, 2.5), matBronze);
    steleCap.position.set(steleX, L.apronH + 1.26 * S, steleZ);
    steleCap.rotation.y = -0.32;
    animGroup.add(steleBase, steleBody, steleCap);

    const stelePlaqueMat = makeCanvasDecal('mat_col_stele_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.marbleShade;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SPQR', w * 0.5, h * 0.34, w - 80);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.fillRect(w * 0.22, h * 0.46, w * 0.56, 10);
        ctx2d.fillRect(w * 0.28, h * 0.60, w * 0.44, 10);
        ctx2d.fillRect(w * 0.34, h * 0.74, w * 0.32, 10);
    }, { width: 256, height: 384, roughness: 0.55, metalness: 0.14 });
    mountSurfaceDecal('dedication_stele_decal', steleBody, stelePlaqueMat, [0.40 * S, 0.68 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const planX = -1.14 * S;
    const planZ = L.centerZ - L.rArc * 0.16;
    const planterGeo = makeLatheProfile([
        [0, 0],
        [0.32 * S, 0],
        [0.38 * S, 0.32 * S],
        [0.44 * S, 0.46 * S],
        [0.42 * S, 0.52 * S],
        [0, 0.52 * S]
    ], lodSeg(12, 8));
    const planter = markNamedPart(makeMesh('courtyard_olive_planter', planterGeo, matRoof));
    planter.position.set(planX, L.apronH - 0.02 * S, planZ);
    animGroup.add(planter);
    planterGeo.dispose();

    const oliveGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.05 });
    for (const [oi, ox, oy, oz, os] of [
        [1, 0, 0.62 * S, 0, 1.0],
        [2, -0.18 * S, 0.54 * S, 0.12 * S, 0.76],
        [3, 0.17 * S, 0.56 * S, -0.10 * S, 0.72]
    ]) {
        const puff = makeMesh(`courtyard_olive_foliage_${oi}`, oliveGeo, matFoliage);
        puff.position.set(planX + ox, L.apronH + oy, planZ + oz);
        puff.scale.setScalar(os);
        animGroup.add(puff);
    }
    oliveGeo.dispose();

    if (hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0.02 * S],
            [0.34 * S, 0.16 * S],
            [0.38 * S, 0.24 * S],
            [0.32 * S, 0.24 * S],
            [0.24 * S, 0.12 * S],
            [0, 0.10 * S]
        ], lodSeg(12, 8));
        const emberGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

        for (const [bi, thEnd] of [[1, -L.halfArcRad], [2, L.halfArcRad]]) {
            const [bx, , bz] = evalArcPos(thEnd, L.rArc - 0.76 * S, 0);
            const baseY = L.step1H + L.step2H - 0.02 * S;
            const bowlY = baseY + 0.72 * S;

            const bowl = markNamedPart(makeMesh(`tripod_brazier_bowl_${bi}`, bowlGeo, matBronze));
            bowl.position.set(bx, bowlY, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`tripod_brazier_ember_${bi}`, emberGeo, matEmber, false);
            ember.position.set(bx, bowlY + 0.22 * S, bz);
            animGroup.add(ember);

            for (let leg = 0; leg < 3; leg++) {
                const a = (leg / 3) * Math.PI * 2 + 0.4;
                const footX = bx + Math.cos(a) * 0.22 * S;
                const footZ = bz + Math.sin(a) * 0.22 * S;
                const topX = bx + Math.cos(a) * 0.14 * S;
                const topZ = bz + Math.sin(a) * 0.14 * S;
                makeStrutBetween(
                    `tripod_brazier_leg_${bi}_${leg + 1}`,
                    [footX, baseY, footZ],
                    [topX, bowlY + 0.08 * S, topZ],
                    [0.028 * S, 0.022 * S],
                    matBronze,
                    { parent: animGroup, embed: 0.025 * S }
                );
            }
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        const bA = colAngles[0];
        const bB = colAngles[1];
        const barY = L.colTopY - 0.28 * S;
        const pBarA = evalArcPos(bA, L.rArc, barY);
        const pBarB = evalArcPos(bB, L.rArc, barY);
        makeStrutBetween('civic_banner_crossbar', pBarA, pBarB, 0.028 * S, matBronze, { parent: animGroup, embed: 0.06 * S });

        const thMidB = (bA + bB) * 0.5;
        const [banX, , banZ] = evalArcPos(thMidB, L.rArc, 0);
        const banGeo = makeSubdividedSheet(0.68 * S, 1.38 * S, 0.018 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.84,
            curveZ: 0.05 * S, pleatAmp: 0.024 * S, pleatCount: 3, centered: false
        });
        const bannerMesh = markNamedPart(makeMesh('civic_ceremonial_banner', banGeo, matBanner));
        bannerMesh.position.set(banX, barY - 0.02 * S, banZ);
        bannerMesh.rotation.y = -thMidB;
        animGroup.add(bannerMesh);
        banGeo.dispose();

        const bannerEmblemMat = makeCanvasDecal('mat_col_banner_emblem', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.bronze;
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = pal.bronze;
            ctx2d.font = 'bold 54px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('IX', w * 0.5, h * 0.50, w - 96);
        }, { width: 256, height: 384, roughness: 0.62, metalness: 0.16 });
        mountSurfaceDecal('civic_banner_emblem_decal', bannerMesh, bannerEmblemMat, [0.44 * S, 0.72 * S], {
            face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
        });

        const amphGeo = makeLatheProfile([
            [0, 0],
            [0.09 * S, 0],
            [0.19 * S, 0.22 * S],
            [0.17 * S, 0.44 * S],
            [0.075 * S, 0.56 * S],
            [0.11 * S, 0.66 * S],
            [0.08 * S, 0.68 * S],
            [0, 0.68 * S]
        ], lodSeg(10, 8));
        const thAmp = colAngles[L.columnCount - 1] - 0.11;
        const [ax1, , az1] = evalArcPos(thAmp, L.rArc - 0.32 * S, 0);
        const amph1 = makeMesh('terracotta_amphora_1', amphGeo, matRoof);
        amph1.position.set(ax1, L.stylobateTopY - 0.02 * S, az1);
        const amph2 = makeMesh('terracotta_amphora_2', amphGeo, matMarbleShade);
        amph2.position.set(ax1 - 0.34 * S, L.stylobateTopY - 0.02 * S, az1 - 0.16 * S);
        amph2.scale.setScalar(0.80);
        animGroup.add(amph1, amph2);
        amphGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.apronH, L.centerZ + 0.55 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofPeakY + 0.14 * S, L.centerZ - L.rArc], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('courtyard_center', animGroup, [0, L.apronH, L.centerZ - L.rArc * 0.28], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([crepidoma1, courtyardApron], { name: 'col_colonnade_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const colWallH = L.roofPeakY - L.stylobateTopY;
    const colWallY = L.stylobateTopY + colWallH * 0.5;
    for (const [ci, cTh] of [['l', -L.halfArcRad * 0.68], ['c', 0], ['r', L.halfArcRad * 0.68]]) {
        const [cx, , cz] = evalArcPos(cTh, L.rArc, 0);
        addCollider({
            name: `col_colonnade_arc_${ci}`,
            type: 'box',
            parentNode: animGroup,
            center: [cx, colWallY, cz],
            rot: [0, -cTh, 0],
            halfExtents: [L.rArc * L.halfArcRad * 0.36, colWallH * 0.5, 0.56 * S],
            layer: 'architecture'
        });
    }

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