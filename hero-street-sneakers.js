// Asset: hero_street_sneakers | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial stylized high-top / low-top streetwear sneakers pair on a display showcase plinth.

export const meta = {
    id: 'hero_street_sneakers',
    name: 'Hero Streetwear Sneakers',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'orbital_icon'],
    sceneTags: ['sneakers', 'footwear', 'ecommerce', 'product', 'streetwear', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_court', options: ['crimson_court', 'volt_cyber', 'panda_monochrome', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        soleThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.35, step: 0.05 },
        collarStyle: { type: 'select', group: 'structure', default: 'high_top', options: ['high_top', 'low_top'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Court High-Top', values: { colorway: 'crimson_court', accentColor: '', soleThickness: 1.0, collarStyle: 'high_top', hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Panda Low-Top Pair', values: { colorway: 'panda_monochrome', accentColor: '', soleThickness: 0.82, collarStyle: 'low_top', hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Cobalt Chunky High', values: { colorway: 'royal_cobalt', accentColor: '', soleThickness: 1.30, collarStyle: 'high_top', hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Volt Cyber Night Edition', values: { colorway: 'volt_cyber', accentColor: '#00E5FF', soleThickness: 1.10, collarStyle: 'high_top', hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Low-Top Display', values: { colorway: 'royal_cobalt', accentColor: '#FF9E2C', soleThickness: 0.92, collarStyle: 'low_top', hasPedestal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ecommerce_headphones_pro', 'ecommerce_smartwatch_display', 'ecommerce_handbag_luxe', 'ecommerce_perfume_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_court', 'volt_cyber', 'panda_monochrome', 'royal_cobalt'], 'crimson_court');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const soleThickness = clamp(options.soleThickness, 0.8, 1.35, 1.0);
    const collarStyle = pick(options.collarStyle, ['high_top', 'low_top'], 'high_top');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, soleThickness, collarStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        crimson_court: {
            primary: '#C93B4B', quarter: '#F4EFE6', midsole: '#FFF6E5', outsole: '#232730',
            lace: '#FFF6E5', metal: '#D4A24C', plinth: '#232833', glow: '#FF9E2C'
        },
        volt_cyber: {
            primary: '#2A313D', quarter: '#3A4352', midsole: '#DCE4EC', outsole: '#1A1F28',
            lace: '#00E5FF', metal: '#B8C4D0', plinth: '#1E242E', glow: '#00E5FF'
        },
        panda_monochrome: {
            primary: '#262A32', quarter: '#F6F4EF', midsole: '#FFFFFF', outsole: '#1E2128',
            lace: '#F6F4EF', metal: '#C6CED8', plinth: '#2B303A', glow: '#FF9E2C'
        },
        royal_cobalt: {
            primary: '#2F6FD6', quarter: '#EEF3FA', midsole: '#FFF8EC', outsole: '#202633',
            lace: '#FFF8EC', metal: '#D4A24C', plinth: '#222836', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_court;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const isHighTop = collarStyle === 'high_top';
    const L = strictLayout({
        S,
        isHighTop: isHighTop ? 1 : 0,
        hasPedestal: hasPedestal ? 1 : 0,
        plinthW: 1.08 * S,
        plinthH: hasPedestal ? 0.14 * S : 0,
        plinthD: 0.86 * S,
        deckH: hasPedestal ? 0.022 * S : 0,
        shoeBaseY: hasPedestal ? (0.14 + 0.022 - 0.008) * S : 0,
        shoeLen: 0.66 * S,
        shoeW: 0.25 * S,
        outsoleH: 0.032 * soleThickness * S,
        midsoleH: 0.068 * soleThickness * S,
        upperH: (isHighTop ? 0.28 : 0.19) * S,
        collarLiftY: (isHighTop ? 0.105 : 0.028) * S,
        rEyelet: 0.011 * S,
        rOrbit: 0.64 * S,
        rCrest: 0.058 * S,
        crestY: (hasPedestal ? 0.162 : 0) * S + (0.10 * soleThickness + (isHighTop ? 0.42 : 0.33)) * S,
        labelY: (hasPedestal ? 0.162 : 0) * S + (0.10 * soleThickness + (isHighTop ? 0.56 : 0.47)) * S
    });

    const matPrimary = makeMat('mat_sneaker_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.04,
        microKind: 'leather', hdrClearcoat: 0.25, hdrClearcoatRoughness: 0.36
    });
    const matQuarter = makeMat('mat_sneaker_quarter', 'cloth_accent', {
        color: pal.quarter, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMidsole = makeMat('mat_sneaker_midsole', 'secondary_trim', {
        color: pal.midsole, roughness: 0.62, metalness: 0.02, microKind: 'rubber'
    });
    const matOutsole = makeMat('mat_sneaker_outsole', 'secondary_trim', {
        color: pal.outsole, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matLace = makeMat('mat_sneaker_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
    });
    const matLining = makeMat('mat_sneaker_lining', 'cloth_accent', {
        color: '#20242C', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_sneaker_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_sneaker_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sneaker_air_glass', 'glass_clear', {
        color: '#D6F2FF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sneaker_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_court;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sneaker_primary) matByName.mat_sneaker_primary.color.set(p.primary);
        if (matByName.mat_sneaker_quarter) matByName.mat_sneaker_quarter.color.set(p.quarter);
        if (matByName.mat_sneaker_midsole) matByName.mat_sneaker_midsole.color.set(p.midsole);
        if (matByName.mat_sneaker_outsole) matByName.mat_sneaker_outsole.color.set(p.outsole);
        if (matByName.mat_sneaker_lace) matByName.mat_sneaker_lace.color.set(p.lace);
        if (matByName.mat_sneaker_metal) matByName.mat_sneaker_metal.color.set(p.metal);
        if (matByName.mat_sneaker_plinth) matByName.mat_sneaker_plinth.color.set(p.plinth);
        if (matByName.mat_sneaker_glow) {
            matByName.mat_sneaker_glow.color.set(g);
            setDayEmissive(matByName.mat_sneaker_glow, g, 0.32);
            setNightEmissive(matByName.mat_sneaker_glow, g, 1.45);
        }
    });

    const matTongueTag = makeCanvasDecal('mat_sneaker_tongue_tag', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIR', w * 0.5, h * 0.36, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('POLY V1', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.05 });

    const upperCrossSection = [
        [-0.86, -0.34], [0.86, -0.34],
        [1.00, -0.10], [0.96, 0.24], [0.74, 0.54], [0.34, 0.72],
        [-0.34, 0.72], [-0.74, 0.54], [-0.96, 0.24], [-1.00, -0.10]
    ];

    const swooshPts = [
        [-0.17 * S, 0.015 * S], [-0.04 * S, -0.042 * S], [0.16 * S, 0.048 * S],
        [0.14 * S, 0.064 * S], [-0.03 * S, -0.008 * S], [-0.16 * S, 0.038 * S]
    ];

    const eyeletGeo = new THREE.CylinderGeometry(L.rEyelet, L.rEyelet, 0.012 * S, 8);
    eyeletGeo.rotateZ(Math.PI * 0.5);

    const buildSingleSneaker = (tag, sideSign, posXYZ, yawRad) => {
        const shoeGroup = markNamedPart(makeGroup(`sneaker_${tag}_group`));
        shoeGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        shoeGroup.rotation.y = yawRad;
        animGroup.add(shoeGroup);

        const halfL = L.shoeLen * 0.5;
        const halfW = L.shoeW * 0.5;
        const archPinch = sideSign * 0.014 * S;

        const solePts = [
            [-halfW * 0.82, -halfL],
            [halfW * 0.82, -halfL],
            [halfW * 0.94, -halfL * 0.42],
            [halfW * 0.82 - archPinch, 0.02 * S],
            [halfW * 1.02, halfL * 0.46],
            [halfW * 0.76, halfL * 0.88],
            [0, halfL],
            [-halfW * 0.76, halfL * 0.88],
            [-halfW * 1.02, halfL * 0.46],
            [-halfW * 0.82 - archPinch, 0.02 * S],
            [-halfW * 0.94, -halfL * 0.42]
        ];

        const outsoleMesh = markNamedPart(makeMesh(
            `sneaker_${tag}_outsole`,
            makeBeveledExtrude(solePts, L.outsoleH, 0.007 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }),
            matOutsole
        ));
        outsoleMesh.position.set(0, L.outsoleH * 0.5, 0);
        shoeGroup.add(outsoleMesh);

        const midsolePts = solePts.map(([px, pz]) => [px * 1.045, pz * 1.025]);
        const midsoleY = L.outsoleH + L.midsoleH * 0.5 - 0.004 * S;
        const midsoleMesh = markNamedPart(makeMesh(
            `sneaker_${tag}_midsole`,
            makeBeveledExtrude(midsolePts, L.midsoleH, 0.014 * S, { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2 }),
            matMidsole
        ));
        midsoleMesh.position.set(0, midsoleY, 0);
        shoeGroup.add(midsoleMesh);

        const airCore = makeMesh(
            `sneaker_${tag}_air_core`,
            makeRoundedBox(L.shoeW * 0.88, L.midsoleH * 0.46, 0.145 * S, 0.014 * S, 2, 2.5),
            matGlow, false
        );
        airCore.position.set(0, midsoleY - 0.002 * S, -halfL * 0.48);
        shoeGroup.add(airCore);

        for (const ws of [-1, 1]) {
            const winMesh = makeMesh(
                `sneaker_${tag}_air_window_${ws > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.018 * S, L.midsoleH * 0.54, 0.16 * S, 0.007 * S, 2, 2.4),
                matGlass, false
            );
            winMesh.position.set(ws * (halfW * 0.97), midsoleY - 0.002 * S, -halfL * 0.48);
            shoeGroup.add(winMesh);
        }

        const upperBaseY = L.outsoleH + L.midsoleH - 0.014 * S;
        const upperPath = [
            [0, upperBaseY + L.upperH * 0.48, -halfL * 0.86],
            [0, upperBaseY + L.upperH * 0.44, -halfL * 0.34],
            [0, upperBaseY + L.upperH * 0.30, halfL * 0.16],
            [0, upperBaseY + L.upperH * 0.17, halfL * 0.62],
            [0, upperBaseY + L.upperH * 0.11, halfL * 0.94]
        ];
        const upperStations = [
            { t: 0.0, profile: upperCrossSection, scaleX: halfW * 0.82, scaleY: L.upperH * 0.66 },
            { t: 0.30, profile: upperCrossSection, scaleX: halfW * 0.90, scaleY: L.upperH * 0.64 },
            { t: 0.60, profile: upperCrossSection, scaleX: halfW * 0.96, scaleY: L.upperH * 0.46 },
            { t: 0.84, profile: upperCrossSection, scaleX: halfW * 0.92, scaleY: L.upperH * 0.32 },
            { t: 1.0, profile: upperCrossSection, scaleX: halfW * 0.52, scaleY: L.upperH * 0.18 }
        ];
        const upperMesh = markNamedPart(makeMesh(
            `sneaker_${tag}_upper`,
            makeLoftSurface(upperPath, upperStations, {
                tubularSeg: 20, radialSeg: 16,
                normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            }),
            matQuarter
        ));
        shoeGroup.add(upperMesh);

        const toeCapPath = [
            [0, upperBaseY + 0.042 * S, halfL * 0.36],
            [0, upperBaseY + 0.046 * S, halfL * 0.72],
            [0, upperBaseY + 0.032 * S, halfL * 0.98]
        ];
        const toeCapStations = [
            { t: 0.0, profile: upperCrossSection, scaleX: halfW * 1.01, scaleY: 0.072 * S },
            { t: 0.55, profile: upperCrossSection, scaleX: halfW * 0.96, scaleY: 0.068 * S },
            { t: 1.0, profile: upperCrossSection, scaleX: halfW * 0.56, scaleY: 0.044 * S }
        ];
        const toeCap = markNamedPart(makeMesh(
            `sneaker_${tag}_toecap`,
            makeLoftSurface(toeCapPath, toeCapStations, {
                tubularSeg: 12, radialSeg: 14,
                normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
            }),
            matPrimary
        ));
        shoeGroup.add(toeCap);

        const heelCounter = markNamedPart(makeMesh(
            `sneaker_${tag}_heel_counter`,
            makeRoundedBox(L.shoeW * 0.92, L.upperH * 0.52, 0.14 * S, 0.036 * S, 3, 2.5),
            matPrimary
        ));
        heelCounter.position.set(0, upperBaseY + L.upperH * 0.28, -halfL * 0.70);
        shoeGroup.add(heelCounter);

        const pullTabPts = [
            [0, upperBaseY + L.upperH * 0.56, -halfL * 0.84],
            [0, upperBaseY + L.upperH * 0.80, -halfL * 0.96],
            [0, upperBaseY + L.upperH * 0.94, -halfL * 0.88],
            [0, upperBaseY + L.upperH * 0.82, -halfL * 0.74]
        ];
        const pullTab = makeMesh(
            `sneaker_${tag}_pull_tab`,
            makeTaperedTube(pullTabPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0] }),
            matPrimary
        );
        shoeGroup.add(pullTab);

        const heelBadge = makeMesh(
            `sneaker_${tag}_heel_badge`,
            makeRoundedBox(0.068 * S, 0.042 * S, 0.018 * S, 0.008 * S, 2, 2.4),
            matMetal
        );
        heelBadge.position.set(0, upperBaseY + L.upperH * 0.34, -halfL * 0.92);
        shoeGroup.add(heelBadge);

        for (const ss of [-1, 1]) {
            const swooshMesh = makeMesh(
                `sneaker_${tag}_swoosh_${ss > 0 ? 'l' : 'r'}`,
                makeBeveledExtrude(swooshPts, 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }),
                matPrimary
            );
            swooshMesh.position.set(ss * (halfW * 0.88), upperBaseY + 0.088 * S, -0.02 * S);
            shoeGroup.add(swooshMesh);
        }

        const collarY = upperBaseY + L.upperH * 0.78;
        const collarZ = -halfL * 0.44;
        const collarRx = halfW * 0.74;
        const collarRz = 0.135 * S;
        const collarPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const dipY = Math.cos(ang) * (isHighTop ? 0.016 : 0.010) * S;
            collarPts.push([Math.sin(ang) * collarRx, collarY + dipY, collarZ - Math.cos(ang) * collarRz]);
        }
        const collarRing = markNamedPart(makeMesh(
            `sneaker_${tag}_collar_ring`,
            makeTaperedTube(collarPts, (isHighTop ? 0.032 : 0.026) * S, 20, 10, { closed: true, profile: 'round' }),
            matPrimary
        ));
        shoeGroup.add(collarRing);

        const sockliner = makeMesh(
            `sneaker_${tag}_sockliner`,
            makeRoundedBox(collarRx * 1.56, 0.065 * S, collarRz * 1.62, 0.024 * S, 2, 2.4),
            matLining
        );
        sockliner.position.set(0, collarY - 0.032 * S, collarZ);
        shoeGroup.add(sockliner);

        const tongueLen = (isHighTop ? 0.24 : 0.17) * S;
        const tongueMesh = markNamedPart(makeMesh(
            `sneaker_${tag}_tongue`,
            makeRoundedBox(L.shoeW * 0.56, tongueLen, 0.036 * S, 0.014 * S, 2, 2.5),
            matQuarter
        ));
        tongueMesh.position.set(0, upperBaseY + (isHighTop ? 0.195 : 0.135) * S, 0.015 * S);
        tongueMesh.rotation.x = -0.46;
        shoeGroup.add(tongueMesh);

        mountSurfaceDecal(`sneaker_${tag}_tongue_label`, tongueMesh, matTongueTag, [0.072 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, tongueLen * 0.22], parent: shoeGroup
        });

        const laceCount = isHighTop ? 5 : 4;
        for (let i = 0; i < laceCount; i++) {
            const u = i / Math.max(1, laceCount - 1);
            const lz = (0.14 - u * 0.16) * S;
            const ly = upperBaseY + (0.11 + u * (isHighTop ? 0.13 : 0.075)) * S;
            const spanX = (0.068 - u * 0.006) * S;
            const lacePts = [
                [-spanX, ly - 0.008 * S, lz],
                [-spanX * 0.45, ly + 0.014 * S, lz + 0.012 * S],
                [spanX * 0.45, ly + 0.014 * S, lz + 0.012 * S],
                [spanX, ly - 0.008 * S, lz]
            ];
            const laceMesh = makeMesh(
                `sneaker_${tag}_lace_${i}`,
                makeTaperedTube(lacePts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] }),
                matLace
            );
            shoeGroup.add(laceMesh);

            for (const es of [-1, 1]) {
                const eyelet = makeMesh(`sneaker_${tag}_eyelet_${i}_${es > 0 ? 'l' : 'r'}`, eyeletGeo, matMetal);
                eyelet.position.set(es * (spanX + 0.008 * S), ly - 0.008 * S, lz);
                shoeGroup.add(eyelet);
            }
        }

        const dubrae = makeMesh(
            `sneaker_${tag}_dubrae`,
            makeRoundedBox(0.052 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        dubrae.position.set(0, upperBaseY + 0.122 * S, 0.158 * S);
        dubrae.rotation.x = -0.58;
        shoeGroup.add(dubrae);

        if (isHighTop) {
            const strapY = collarY - 0.042 * S;
            const strapPts = [
                [-collarRx * 1.14, strapY, collarZ - 0.02 * S],
                [-collarRx * 1.12, strapY + 0.006 * S, collarZ + collarRz * 0.92],
                [0, strapY + 0.014 * S, collarZ + collarRz * 1.32],
                [collarRx * 1.12, strapY + 0.006 * S, collarZ + collarRz * 0.92],
                [collarRx * 1.14, strapY, collarZ - 0.02 * S]
            ];
            const ankleStrap = markNamedPart(makeMesh(
                `sneaker_${tag}_ankle_strap`,
                makeTaperedTube(strapPts, 0.024 * S, 16, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] }),
                matPrimary
            ));
            shoeGroup.add(ankleStrap);

            const buckle = makeMesh(
                `sneaker_${tag}_strap_buckle`,
                makeRoundedBox(0.024 * S, 0.044 * S, 0.056 * S, 0.006 * S, 2, 2.4),
                matMetal
            );
            buckle.position.set(sideSign * (collarRx * 1.16), strapY + 0.004 * S, collarZ + collarRz * 0.56);
            shoeGroup.add(buckle);
        }
    };

    buildSingleSneaker('l', 1, [0.19 * S, L.shoeBaseY, -0.05 * S], -0.34);
    buildSingleSneaker('r', -1, [-0.19 * S, L.shoeBaseY, 0.05 * S], 0.28);
    eyeletGeo.dispose();

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deckPad = makeMesh(
            'showcase_plinth_deck',
            makeRoundedBox(L.plinthW * 0.90, L.deckH, L.plinthD * 0.88, 0.012 * S, 2, 2.5),
            matOutsole
        );
        deckPad.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
        animGroup.add(deckPad);

        const ledStrip = makeMesh(
            'showcase_plinth_led_trim',
            makeRoundedBox(L.plinthW * 0.94, 0.014 * S, L.plinthD * 0.92, 0.006 * S, 2, 2.4),
            matGlow, false
        );
        ledStrip.position.set(0, L.plinthH - 0.004 * S, 0);
        animGroup.add(ledStrip);

        const footGeo = makeRoundedBox(0.13 * S, 0.026 * S, 0.13 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_sneaker_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AIR POLY V1', w * 0.5, h * 0.36, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('LIMITED EDITION DROP', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.36 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'showcase_plinth_rear_bay',
            makeRecessedPanel(0.44 * S, 0.078 * S, 0.032 * S, 0.018 * S, 0.020 * S, 0.006 * S),
            matOutsole
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.010 * S);
        animGroup.add(rearVent);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.shoeBaseY + 0.18 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 28);
        const orbitRing = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        orbitRing.rotation.set(Math.PI * 0.5 + 0.14, 0, 0.08);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
        for (const ns of [-1, 1]) {
            const node = makeMesh(`showcase_orbit_node_${ns > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            node.position.set(ns * L.rOrbit, ns * 0.05 * S, 0);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crestY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const crestGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrest, 0)));
    const crestMesh = makeMesh('showcase_crest_gem', crestGeo, matGlow, false);
    crestMesh.userData.allowFloat = true;
    corePivot.add(crestMesh);
    crestGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sneakers_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}