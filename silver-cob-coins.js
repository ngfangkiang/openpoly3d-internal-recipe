// Asset: silver_cob_coins | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hand-hammered Spanish colonial silver cob coin hoard (macuquinas) with optional cinched leather pouch & royal assay wax seal.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Facing: +Z

export const meta = {
    id: 'silver_cob_coins',
    name: 'Silver Cob Coins',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_hoard'],
    sceneTags: ['coins', 'silver', 'cob', 'pirate', 'treasure', 'loot', 'pickup', 'macuquina', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        patinaStyle: { type: 'select', group: 'style', default: 'tarnished_hoard', options: ['mint_bright', 'tarnished_hoard', 'sunken_reales'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinTiers: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasLeatherPouch: { type: 'boolean', group: 'structure', default: true },
        hasWaxSealTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Silver Hoard', values: { patinaStyle: 'tarnished_hoard', accentColor: '', coinTiers: 5, hasLeatherPouch: true, hasWaxSealTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Reales', values: { patinaStyle: 'mint_bright', accentColor: '', coinTiers: 3, hasLeatherPouch: false, hasWaxSealTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Galleon Treasury', values: { patinaStyle: 'tarnished_hoard', accentColor: '', coinTiers: 7, hasLeatherPouch: true, hasWaxSealTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Sunken Relic Glow', values: { patinaStyle: 'sunken_reales', accentColor: '#00E5FF', coinTiers: 5, hasLeatherPouch: true, hasWaxSealTag: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Assayed Mint Stacks', values: { patinaStyle: 'mint_bright', accentColor: '#D4A24C', coinTiers: 6, hasLeatherPouch: false, hasWaxSealTag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'pirate_cutlass_blade', 'antique_brass_compass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const patinaStyle = pick(options.patinaStyle, ['mint_bright', 'tarnished_hoard', 'sunken_reales'], 'tarnished_hoard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinTiers = clampInt(options.coinTiers, 3, 7, 5);
    const hasLeatherPouch = options.hasLeatherPouch !== undefined ? Boolean(options.hasLeatherPouch) : true;
    const hasWaxSealTag = options.hasWaxSealTag !== undefined ? Boolean(options.hasWaxSealTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ patinaStyle, accentColor, coinTiers, hasLeatherPouch, hasWaxSealTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: patinaStyle === 'sunken_reales' ? 'epic' : 'rare'
    });

    const PALETTES = {
        mint_bright: {
            silverMain: '#CFD8E3',
            silverAged: '#9EAAB8',
            brass: '#D8A94E',
            leather: '#6A4126',
            cord: '#C9B08A',
            wax: '#B8333D',
            gem: '#2F81F7'
        },
        tarnished_hoard: {
            silverMain: '#B9C3CE',
            silverAged: '#7E8894',
            brass: '#C99642',
            leather: '#54341E',
            cord: '#B69A72',
            wax: '#9E2A35',
            gem: '#FF9E2C'
        },
        sunken_reales: {
            silverMain: '#9EB2B8',
            silverAged: '#627980',
            brass: '#8DA388',
            leather: '#3B3028',
            cord: '#8C8875',
            wax: '#2F6F6D',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[patinaStyle] || PALETTES.tarnished_hoard;
    const gemHex = resolveHex(accentColor, pal.gem);
    const waxHex = resolveHex(accentColor, pal.wax);

    const L = strictLayout({
        S,
        coinTiers,
        hasLeatherPouch,
        hasWaxSealTag,
        coinH: 0.017 * S,
        coinStepY: 0.0154 * S,
        rCobLarge: 0.054 * S,
        rCobMed: 0.047 * S,
        rCobSmall: 0.040 * S,
        rPouchBelly: 0.104 * S,
        rPouchNeck: 0.050 * S,
        pouchH: 0.215 * S,
        pouchX: -0.108 * S,
        pouchZ: -0.088 * S,
        stackMainX: 0.068 * S,
        stackMainZ: -0.012 * S,
        stackLeftX: -0.058 * S,
        stackLeftZ: 0.095 * S,
        stackBackX: 0.156 * S,
        stackBackZ: -0.094 * S,
        rWaxSeal: 0.034 * S,
        sealH: 0.014 * S,
        rGem: 0.020 * S
    });

    const matSilverMain = makeMat('mat_cob_silver', 'metal_hardware', {
        color: pal.silverMain, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSilverAged = makeMat('mat_cob_silver_aged', 'secondary_trim', {
        color: pal.silverAged, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cob_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_pouch_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.03,
        microKind: 'leather', aoMode: 'warm'
    });
    const matLeatherDark = makeMat('mat_pouch_interior', 'secondary_trim', {
        color: '#2B1B11', roughness: 0.88, metalness: 0.0, microKind: 'leather'
    });
    const matCord = makeMat('mat_hemp_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_assay_wax', 'organic_skin', {
        color: waxHex, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_assay_parchment', 'cloth_accent', {
        color: '#EDE0C4', roughness: 0.82, metalness: 0.0, aoMode: 'warm'
    });
    const matGem = makeMat('mat_assay_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCobStampDecal = makeCanvasDecal('mat_cob_stamp_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 48, 56, 0.78)';
        ctx.lineWidth = w * 0.034;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(245, 250, 255, 0.55)';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(38, 44, 52, 0.82)';
        const barW = w * 0.10, barL = r * 1.18;
        ctx.fillRect(cx - barW * 0.5, cy - barL * 0.5, barW, barL);
        ctx.fillRect(cx - barL * 0.5, cy - barW * 0.5, barL, barW);

        const capW = w * 0.22, capT = w * 0.065;
        ctx.fillRect(cx - capW * 0.5, cy - barL * 0.5 - capT * 0.3, capW, capT);
        ctx.fillRect(cx - capW * 0.5, cy + barL * 0.5 - capT * 0.7, capW, capT);
        ctx.fillRect(cx - barL * 0.5 - capT * 0.3, cy - capW * 0.5, capT, capW);
        ctx.fillRect(cx + barL * 0.5 - capT * 0.7, cy - capW * 0.5, capT, capW);

        const qOff = r * 0.34;
        for (const [qx, qy] of [[-qOff, -qOff], [qOff, -qOff], [-qOff, qOff], [qOff, qOff]]) {
            ctx.beginPath();
            ctx.arc(cx + qx, cy + qy, w * 0.055, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.42, alphaTest: 0.12 });

    const matWaxStampDecal = makeCanvasDecal('mat_wax_stamp_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.40;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 224, 178, 0.78)';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.85, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 224, 178, 0.85)';
        ctx.font = `bold ${Math.round(w * 0.26)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIII', cx, cy + w * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.08, alphaTest: 0.15 });

    const matParchmentDecal = makeCanvasDecal('mat_parchment_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(92, 62, 34, 0.75)';
        ctx.lineWidth = Math.max(3, w * 0.02);
        ctx.strokeRect(w * 0.08, h * 0.10, w * 0.84, h * 0.80);
        ctx.fillStyle = 'rgba(72, 46, 24, 0.88)';
        ctx.font = `bold ${Math.round(h * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIII REALES', w * 0.5, h * 0.38, w * 0.74);
        ctx.font = `${Math.round(h * 0.16)}px serif`;
        ctx.fillText('POTOSI · AG', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 256, height: 192, roughness: 0.82, metalness: 0.0, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.patinaStyle] || PALETTES.tarnished_hoard;
        const gHex = rHex(applied.accentColor, p.gem);
        const wHex = rHex(applied.accentColor, p.wax);
        if (matByName.mat_cob_silver) matByName.mat_cob_silver.color.set(p.silverMain);
        if (matByName.mat_cob_silver_aged) matByName.mat_cob_silver_aged.color.set(p.silverAged);
        if (matByName.mat_cob_brass) matByName.mat_cob_brass.color.set(p.brass);
        if (matByName.mat_pouch_leather) matByName.mat_pouch_leather.color.set(p.leather);
        if (matByName.mat_hemp_cord) matByName.mat_hemp_cord.color.set(p.cord);
        if (matByName.mat_assay_wax) matByName.mat_assay_wax.color.set(wHex);
        if (matByName.mat_assay_gem) {
            matByName.mat_assay_gem.color.set(gHex);
            setDayEmissive(matByName.mat_assay_gem, gHex, 0.18);
            setNightEmissive(matByName.mat_assay_gem, gHex, 1.35);
        }
    });

    const makeCobContour = (rBase, sides, jitterAmp, seedPhase) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const ang = (i / sides) * Math.PI * 2;
            const wave = Math.sin(ang * 2.0 + seedPhase) * 0.55 + Math.cos(ang * 3.0 - seedPhase * 1.3) * 0.45;
            const r = rBase * (1.0 + wave * jitterAmp);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const makeCobGeo = (rBase, thickness, sides, jitterAmp, seedPhase) => {
        const pts = makeCobContour(rBase, sides, jitterAmp, seedPhase);
        return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, thickness, 0.0034 * S, {
            axis: 'y',
            cornerRadius: rBase * 0.24,
            cornerSegments: 2,
            bevelSegments: 2,
            smoothBevel: true
        }));
    };

    const buildCoinStack = (prefix, cx, cz, count, rBase, phaseOffset) => {
        let topMesh = null;
        let topY = 0;
        for (let i = 0; i < count; i++) {
            const sides = 7 + ((i + Math.round(phaseOffset * 3)) % 3);
            const rCoin = rBase * (1.0 - i * 0.018 + (rand() - 0.5) * 0.05);
            const geo = makeCobGeo(rCoin, L.coinH, sides, 0.11, phaseOffset + i * 1.45);
            const mat = (i % 3 === 1) ? matSilverAged : matSilverMain;
            const mesh = makeMesh(`${prefix}_coin_${i + 1}`, geo, mat);
            const jitterX = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
            const jitterZ = i === 0 ? 0 : (rand() - 0.5) * 0.011 * S;
            const yPos = L.coinH * 0.5 + i * L.coinStepY;
            mesh.position.set(cx + jitterX, yPos, cz + jitterZ);
            mesh.rotation.y = (i * 1.15) + (rand() - 0.5) * 0.6;
            if (i > 0) {
                mesh.rotation.x = (rand() - 0.5) * 0.035;
                mesh.rotation.z = (rand() - 0.5) * 0.035;
            }
            animGroup.add(i === count - 1 ? markNamedPart(mesh) : mesh);
            geo.dispose();
            topMesh = mesh;
            topY = yPos + L.coinH * 0.5;
        }
        return { topMesh, topY };
    };

    const mainStack = buildCoinStack('cob_stack_main', L.stackMainX, L.stackMainZ, L.coinTiers, L.rCobLarge, 0.4);
    const leftCount = Math.max(2, L.coinTiers - 1);
    const leftStack = buildCoinStack('cob_stack_left', L.stackLeftX, L.stackLeftZ, leftCount, L.rCobMed, 2.1);
    const backCount = Math.max(2, L.coinTiers - 2);
    buildCoinStack('cob_stack_back', L.stackBackX, L.stackBackZ, backCount, L.rCobMed, 4.3);

    if (mainStack.topMesh) {
        mountSurfaceDecal('cob_main_top_stamp', mainStack.topMesh, matCobStampDecal, [L.rCobLarge * 1.32, L.rCobLarge * 1.32], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: mainStack.topMesh
        });
    }

    const heroCoinGroup = makeGroup('cob_hero_leaning_group');
    const heroCoinGeo = makeCobGeo(L.rCobLarge * 1.10, L.coinH * 1.12, 8, 0.12, 1.1);
    const heroCoinMesh = markNamedPart(makeMesh('cob_hero_showcase_coin', heroCoinGeo, matSilverMain));
    heroCoinGroup.add(heroCoinMesh);
    heroCoinGeo.dispose();

    mountSurfaceDecal('cob_hero_stamp_decal', heroCoinMesh, matCobStampDecal, [L.rCobLarge * 1.46, L.rCobLarge * 1.46], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: heroCoinGroup
    });

    const crossBarGeoV = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.006 * S, L.rCobLarge * 1.12, 0.002 * S, 1, 2.4));
    const crossBarV = makeMesh('cob_hero_cross_v', crossBarGeoV, matSilverAged);
    crossBarV.position.set(0, L.coinH * 0.52, 0);
    heroCoinGroup.add(crossBarV);
    crossBarGeoV.dispose();

    const crossBarGeoH = bakeConvexEdgeHighlight(makeRoundedBox(L.rCobLarge * 1.06, 0.0055 * S, 0.011 * S, 0.002 * S, 1, 2.4));
    const crossBarH = makeMesh('cob_hero_cross_h', crossBarGeoH, matSilverAged);
    crossBarH.position.set(0, L.coinH * 0.54, 0);
    heroCoinGroup.add(crossBarH);
    crossBarGeoH.dispose();

    heroCoinGroup.position.set(0.048 * S, L.rCobLarge * 0.96, 0.068 * S);
    heroCoinGroup.rotation.set(1.12, 0.16, -0.06);
    animGroup.add(heroCoinGroup);

    const scatterCoords = [
        [-0.146 * S, 0.068 * S, L.rCobSmall, 0.8, 0],
        [-0.004 * S, 0.156 * S, L.rCobSmall, 1.9, 1],
        [0.132 * S, 0.095 * S, L.rCobMed, 3.2, 0],
        [0.188 * S, 0.002 * S, L.rCobSmall, 4.7, 1],
        [0.040 * S, -0.146 * S, L.rCobSmall, 5.5, 0]
    ];
    for (const [idx, [sx, sz, sr, sphase, matIdx]] of scatterCoords.entries()) {
        const scGeo = makeCobGeo(sr, L.coinH, 7 + (idx % 3), 0.12, sphase);
        const scMesh = makeMesh(`cob_scatter_${idx + 1}`, scGeo, matIdx === 1 ? matSilverAged : matSilverMain);
        scMesh.position.set(sx, L.coinH * 0.5, sz);
        scMesh.rotation.y = sphase;
        animGroup.add(scMesh);
        scGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.stackLeftX, leftStack.topY + 0.004 * S, L.stackLeftZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [L.rGem * 1.24, -0.004 * S], [L.rGem * 1.30, 0.008 * S],
        [L.rGem * 0.92, 0.012 * S], [0, 0.006 * S]
    ], 12));
    corePivot.add(makeMesh('cob_assay_gem_bezel', bezelGeo, matBrass));
    bezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('cob_assay_relic_gem', gemGeo, matGem));
    gemMesh.position.set(0, L.rGem * 0.62, 0);
    gemMesh.scale.set(1.0, 0.85, 1.0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    if (L.hasLeatherPouch) {
        const pouchGroup = makeGroup('cob_leather_pouch_group');
        pouchGroup.position.set(L.pouchX, 0, L.pouchZ);
        pouchGroup.rotation.y = 0.42;

        const evalPouchR = (y) => {
            const u = Math.max(0, Math.min(1, y / L.pouchH));
            if (u < 0.72) {
                const t = u / 0.72;
                return L.rPouchBelly * (0.64 + 0.36 * Math.sin(t * Math.PI * 0.82)) * (1 - 0.35 * Math.pow(t, 2.4));
            }
            const t2 = (u - 0.72) / 0.28;
            return L.rPouchNeck * (1.0 + 0.42 * t2);
        };

        const pouchProfile = [
            [0, 0],
            [L.rPouchBelly * 0.66, 0],
            [L.rPouchBelly * 0.94, L.pouchH * 0.16],
            [L.rPouchBelly * 1.00, L.pouchH * 0.38],
            [L.rPouchBelly * 0.86, L.pouchH * 0.58],
            [L.rPouchNeck * 1.04, L.pouchH * 0.72],
            [L.rPouchNeck * 1.24, L.pouchH * 0.88],
            [L.rPouchNeck * 1.42, L.pouchH],
            [L.rPouchNeck * 1.18, L.pouchH],
            [L.rPouchNeck * 0.90, L.pouchH * 0.76],
            [0, L.pouchH * 0.74]
        ];
        const pouchGeo = makeLatheProfile(pouchProfile, 20);
        pouchGroup.add(markNamedPart(makeMesh('cob_pouch_body', pouchGeo, matLeather)));
        pouchGeo.dispose();

        const innerBedGeo = makeLatheProfile([
            [0, L.pouchH * 0.74], [L.rPouchNeck * 0.96, L.pouchH * 0.74],
            [L.rPouchNeck * 1.06, L.pouchH * 0.80], [0, L.pouchH * 0.82]
        ], 14);
        pouchGroup.add(makeMesh('cob_pouch_inner_bed', innerBedGeo, matLeatherDark));
        innerBedGeo.dispose();

        const cinchY = L.pouchH * 0.72;
        const cordPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const r = L.rPouchNeck * 1.10;
            cordPts.push([Math.cos(a) * r, cinchY, Math.sin(a) * r]);
        }
        const cinchGeo = makeTaperedTube(cordPts, 0.0075 * S, 20, 8, { closed: true });
        pouchGroup.add(makeMesh('cob_pouch_drawstring_ring', cinchGeo, matCord));
        cinchGeo.dispose();

        for (const [ti, sideSign] of [[-1], [1]].entries()) {
            const sgn = sideSign[0];
            const tailPts = [];
            for (let k = 0; k <= 5; k++) {
                const f = k / 5;
                const y = cinchY - f * L.pouchH * 0.44;
                const ang = 0.25 + sgn * (0.18 + f * 0.32);
                const r = evalPouchR(y) + 0.008 * S;
                tailPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
            }
            const tailGeo = makeTaperedTube(tailPts, [0.0065 * S, 0.0055 * S], 10, 6);
            pouchGroup.add(makeMesh(`cob_pouch_cord_tail_${ti + 1}`, tailGeo, matCord));
            tailGeo.dispose();

            const tipPt = tailPts[tailPts.length - 1];
            const agletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.010 * S], [0.0075 * S, -0.008 * S], [0.0065 * S, 0.010 * S], [0, 0.011 * S]
            ], 8));
            const aglet = makeMesh(`cob_pouch_aglet_${ti + 1}`, agletGeo, matBrass);
            aglet.position.set(tipPt[0], tipPt[1] - 0.006 * S, tipPt[2]);
            pouchGroup.add(aglet);
            agletGeo.dispose();
        }

        const eyeletGeo = new THREE.TorusGeometry(0.008 * S, 0.0026 * S, 6, 10);
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI * 0.5) + 0.35;
            const r = L.rPouchNeck * 1.18;
            const ey = makeMesh(`cob_pouch_eyelet_${i + 1}`, eyeletGeo, matBrass);
            ey.position.set(Math.cos(a) * r, L.pouchH * 0.84, Math.sin(a) * r);
            ey.rotation.y = -a + Math.PI * 0.5;
            pouchGroup.add(ey);
        }
        eyeletGeo.dispose();

        const seamPts = [];
        for (let k = 0; k <= 6; k++) {
            const y = L.pouchH * (0.10 + (k / 6) * 0.62);
            const r = evalPouchR(y) + 0.002 * S;
            seamPts.push([0, y, -r]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.005 * S, 10, 6);
        pouchGroup.add(makeMesh('cob_pouch_rear_welt', seamGeo, matLeatherDark));
        seamGeo.dispose();

        const beltTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        const beltTab = makeMesh('cob_pouch_rear_tab', beltTabGeo, matLeather);
        beltTab.position.set(0, L.pouchH * 0.56, -evalPouchR(L.pouchH * 0.56) - 0.003 * S);
        pouchGroup.add(beltTab);
        beltTabGeo.dispose();

        const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 8, 12);
        const dRing = makeMesh('cob_pouch_rear_dring', dRingGeo, matBrass);
        dRing.position.set(0, L.pouchH * 0.52, -evalPouchR(L.pouchH * 0.52) - 0.012 * S);
        pouchGroup.add(dRing);
        dRingGeo.dispose();

        const mouthCoins = [
            [0.016 * S, L.pouchH * 0.84, 0.014 * S, 0.55, 0.25, -0.30, 0],
            [-0.018 * S, L.pouchH * 0.86, 0.004 * S, -0.35, 1.40, 0.48, 1],
            [0.002 * S, L.pouchH * 0.88, -0.018 * S, 0.62, -0.80, 0.18, 0]
        ];
        for (const [mi, [mx, my, mz, rx, ry, rz, mIdx]] of mouthCoins.entries()) {
            const mcGeo = makeCobGeo(L.rCobSmall * 0.94, L.coinH, 8, 0.11, 6.2 + mi * 1.7);
            const mc = makeMesh(`cob_pouch_spill_${mi + 1}`, mcGeo, mIdx === 1 ? matSilverAged : matSilverMain);
            mc.position.set(mx, my, mz);
            mc.rotation.set(rx, ry, rz);
            pouchGroup.add(mc);
            mcGeo.dispose();
        }

        animGroup.add(pouchGroup);
    }

    if (L.hasWaxSealTag) {
        const tagGroup = makeGroup('cob_assay_tag_group');

        const parchmentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.007 * S, 0.062 * S, 0.002 * S, 1, 2.3));
        const parchmentMesh = markNamedPart(makeMesh('cob_assay_parchment_tag', parchmentGeo, matParchment));
        parchmentMesh.position.set(0.162 * S, 0.0035 * S, 0.168 * S);
        parchmentMesh.rotation.y = -0.26;
        tagGroup.add(parchmentMesh);
        parchmentGeo.dispose();

        mountSurfaceDecal('cob_assay_parchment_text', parchmentMesh, matParchmentDecal, [0.070 * S, 0.052 * S], {
            face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: parchmentMesh
        });

        const sealPts = makeCobContour(L.rWaxSeal, 12, 0.09, 2.8);
        const sealGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sealPts, L.sealH, 0.0035 * S, {
            axis: 'y', cornerRadius: L.rWaxSeal * 0.20, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        }));
        const sealMesh = markNamedPart(makeMesh('cob_assay_wax_seal', sealGeo, matWax));
        sealMesh.position.set(0.092 * S, L.sealH * 0.5, 0.166 * S);
        tagGroup.add(sealMesh);
        sealGeo.dispose();

        const sealRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWaxSeal * 0.62, L.sealH * 0.5], [L.rWaxSeal * 0.80, L.sealH * 0.5],
            [L.rWaxSeal * 0.78, L.sealH * 0.5 + 0.0045 * S], [L.rWaxSeal * 0.64, L.sealH * 0.5 + 0.0045 * S]
        ], 16));
        const sealRim = makeMesh('cob_assay_wax_rim', sealRimGeo, matWax);
        sealRim.position.set(0.092 * S, 0, 0.166 * S);
        tagGroup.add(sealRim);
        sealRimGeo.dispose();

        mountSurfaceDecal('cob_assay_wax_stamp', sealMesh, matWaxStampDecal, [L.rWaxSeal * 1.16, L.rWaxSeal * 1.16], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: sealMesh
        });

        const tiePts = [
            [0.092 * S, 0.006 * S, 0.166 * S],
            [0.118 * S, 0.009 * S, 0.164 * S],
            [0.132 * S, 0.007 * S, 0.166 * S]
        ];
        const tieGeo = makeTaperedTube(tiePts, 0.0032 * S, 8, 6);
        tagGroup.add(makeMesh('cob_assay_tie_cord', tieGeo, matCord));
        tieGeo.dispose();

        animGroup.add(tagGroup);
    }

    addSocket('pickup_center', animGroup, [0.02 * S, 0.08 * S, 0.01 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_silver_cob_coins_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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