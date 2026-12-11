// Asset: bronze_medal | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi Bronze Medal collectible with 3D laurel wreath, pleated award ribbon & walnut display plinth.
// Rig: handheld_showcase (core_pivot + pickup_center socket) | Align: auto-bottom

export const meta = {
    id: 'bronze_medal',
    name: 'Bronze Medal',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'award_badge'],
    sceneTags: ['medal', 'bronze', 'award', 'trophy', 'third_place', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'antique_bronze', options: ['antique_bronze', 'burnished_copper', 'aged_patina'] },
        ribbonColor: { type: 'color', group: 'style', default: '' },
        medalDiameter: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        hasLaurelAndStand: { type: 'boolean', group: 'structure', default: true },
        hasRibbonDrape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Championship Bronze',
            values: { finish: 'antique_bronze', ribbonColor: '', medalDiameter: 0.26, hasLaurelAndStand: true, hasRibbonDrape: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Coin Medal',
            values: { finish: 'burnished_copper', ribbonColor: '#2F6FD6', medalDiameter: 0.20, hasLaurelAndStand: false, hasRibbonDrape: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Podium Medallion',
            values: { finish: 'antique_bronze', ribbonColor: '#C93B4B', medalDiameter: 0.34, hasLaurelAndStand: true, hasRibbonDrape: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Relic Bronze',
            values: { finish: 'aged_patina', ribbonColor: '#FF9E2C', medalDiameter: 0.28, hasLaurelAndStand: true, hasRibbonDrape: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ribboned Field Medal',
            values: { finish: 'burnished_copper', ribbonColor: '#3B8C5A', medalDiameter: 0.26, hasLaurelAndStand: false, hasRibbonDrape: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['silver_medal', 'gold_medal', 'championship_trophy_cup', 'laurel_victory_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['antique_bronze', 'burnished_copper', 'aged_patina'], 'antique_bronze');
    const ribbonColor = typeof options.ribbonColor === 'string' ? options.ribbonColor.trim() : '';
    const medalDiameter = clamp(options.medalDiameter, 0.20, 0.34, 0.26);
    const hasLaurelAndStand = options.hasLaurelAndStand !== undefined ? Boolean(options.hasLaurelAndStand) : true;
    const hasRibbonDrape = options.hasRibbonDrape !== undefined ? Boolean(options.hasRibbonDrape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, ribbonColor, medalDiameter, hasLaurelAndStand, hasRibbonDrape, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'aged_patina' ? 'epic' : 'rare'
    });

    const PALETTES = {
        antique_bronze: {
            main: '#B87333',
            bright: '#DDA15E',
            dark: '#6B4226',
            ribbon: '#B83344',
            wood: '#6E4726',
            velvet: '#2C2438',
            gem: '#FF9E2C'
        },
        burnished_copper: {
            main: '#C8784A',
            bright: '#E8A87C',
            dark: '#7A4428',
            ribbon: '#2F6FD6',
            wood: '#7A4E2A',
            velvet: '#1F2C44',
            gem: '#FFB84D'
        },
        aged_patina: {
            main: '#9E6B3B',
            bright: '#C49A6C',
            dark: '#4D5E52',
            ribbon: '#3B6E5C',
            wood: '#5A3A22',
            velvet: '#22332E',
            gem: '#48E5C2'
        }
    };
    const pal = PALETTES[finish] || PALETTES.antique_bronze;
    const ribHex = resolveHex(ribbonColor, pal.ribbon);
    const gemHex = resolveHex(ribbonColor, pal.gem);

    const rDisc = medalDiameter * 0.5 * S;
    const discThick = 0.030 * S;
    const plinthH = hasLaurelAndStand ? 0.056 * S : 0;
    const cradleLift = hasLaurelAndStand ? 0.022 * S : 0;
    const medalCenterY = plinthH + cradleLift + rDisc;

    const L = strictLayout({
        S,
        rDisc,
        rField: rDisc * 0.72,
        rBezel: rDisc * 1.04,
        discThick,
        halfT: discThick * 0.5,
        plinthH,
        plinthW: Math.max(rDisc * 1.65, 0.20 * S),
        plinthD: Math.max(rDisc * 0.82, 0.11 * S),
        medalCenterY,
        bailBaseY: medalCenterY + rDisc * 0.94,
        bailTopY: medalCenterY + rDisc * 1.18,
        rBailRing: 0.022 * S,
        claspY: medalCenterY + rDisc * 1.28,
        claspW: Math.max(rDisc * 0.86, 0.105 * S),
        claspH: 0.024 * S,
        claspD: 0.022 * S,
        ribbonTopY: medalCenterY + rDisc * 1.28 + 0.145 * S,
        coreY: medalCenterY + rDisc * 1.05,
        coreZ: discThick * 0.5 + 0.011 * S,
        rGem: 0.014 * S
    });

    const matBronzeMain = makeMat('mat_bronze_main', 'primary_surface', {
        color: pal.main, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoMode: 'warm'
    });
    const matBronzeBright = makeMat('mat_bronze_bright', 'metal_hardware', {
        color: pal.bright, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matBronzeDark = makeMat('mat_bronze_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
        aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: ribHex, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matStandVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCoreGem = makeMat('mat_core_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.16,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_medal_front_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;

        const grad = ctx.createRadialGradient(cx, cy - rad * 0.18, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#DDA15E');
        grad.addColorStop(0.58, '#B87333');
        grad.addColorStop(1, '#7A4922');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 232, 196, 0.34)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.46, cy + Math.sin(a) * rad * 0.46);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.80, cy + Math.sin(a) * rad * 0.80);
            ctx.stroke();
        }

        ctx.strokeStyle = '#5A3216';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#F2C78E';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F5D29E';
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.91, cy + Math.sin(a) * rad * 0.91, 4.5, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#532D12';
        ctx.font = 'bold 210px Georgia, serif';
        ctx.fillText('3', cx + 4, cy - 10, w * 0.56);
        ctx.fillStyle = '#FFE4B5';
        ctx.fillText('3', cx, cy - 16, w * 0.56);

        ctx.fillStyle = '#532D12';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('BRONZE', cx + 2, cy + rad * 0.54 + 2, w * 0.54);
        ctx.fillStyle = '#F9D9A4';
        ctx.fillText('BRONZE', cx, cy + rad * 0.54, w * 0.54);
    }, { size: 512, roughness: 0.34, metalness: 0.46, clipCircle: true, transparent: true });

    const matDecalBack = makeCanvasDecal('mat_medal_back_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;

        const grad = ctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
        grad.addColorStop(0, '#C27D3E');
        grad.addColorStop(0.75, '#9A5C28');
        grad.addColorStop(1, '#683C1A');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8BA80';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#542F13';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#F3CFA0';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('III', cx, cy - rad * 0.30, w * 0.44);

        ctx.fillStyle = '#F2C78E';
        ctx.fillRect(cx - rad * 0.42, cy - 3, rad * 0.84, 6);

        ctx.fillStyle = '#F5D6A8';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MERIT AWARD', cx, cy + rad * 0.24, w * 0.62);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillStyle = '#D9A76C';
        ctx.fillText('CAST BRONZE', cx, cy + rad * 0.46, w * 0.56);
    }, { size: 512, roughness: 0.38, metalness: 0.44, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.antique_bronze;
        const nextRib = rHex(applied.ribbonColor, p.ribbon);
        const nextGem = rHex(applied.ribbonColor, p.gem);
        if (matByName.mat_bronze_main) matByName.mat_bronze_main.color.set(p.main);
        if (matByName.mat_bronze_bright) matByName.mat_bronze_bright.color.set(p.bright);
        if (matByName.mat_bronze_dark) matByName.mat_bronze_dark.color.set(p.dark);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(nextRib);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(nextGem);
            setDayEmissive(matByName.mat_core_gem, nextGem, 0.20);
            setNightEmissive(matByName.mat_core_gem, nextGem, 1.35);
        }
    });

    const segRadial = lodSeg(28, 18);

    // 1. Primary Medallion Body (watertight stepped lathe rotated to face +Z)
    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfT * 0.72],
        [L.rField * 0.96, -L.halfT * 0.72],
        [L.rField * 1.06, -L.halfT * 0.94],
        [L.rDisc * 0.95, -L.halfT],
        [L.rDisc, -L.halfT * 0.65],
        [L.rDisc, L.halfT * 0.65],
        [L.rDisc * 0.95, L.halfT],
        [L.rField * 1.06, L.halfT * 0.94],
        [L.rField * 0.96, L.halfT * 0.72],
        [0, L.halfT * 0.72]
    ], segRadial));
    discGeo.rotateX(Math.PI * 0.5);
    const discMesh = makeMesh('medal_disc_core', discGeo, matBronzeMain);
    discMesh.position.set(0, L.medalCenterY, 0);
    animGroup.add(markNamedPart(discMesh));
    discGeo.dispose();

    // Flat-capped front & back engraving pads (proud of recess by >= 0.005*S, unobstructed for decals)
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rField * 0.92, 0],
        [L.rField * 0.88, 0.006 * S],
        [0, 0.006 * S]
    ], segRadial);
    const frontPadGeo = padGeo.clone();
    frontPadGeo.rotateX(Math.PI * 0.5);
    const frontPadMesh = makeMesh('medal_front_pad', frontPadGeo, matBronzeDark);
    frontPadMesh.position.set(0, L.medalCenterY, L.halfT * 0.70);
    animGroup.add(markNamedPart(frontPadMesh));
    frontPadGeo.dispose();

    const backPadGeo = padGeo.clone();
    backPadGeo.rotateX(-Math.PI * 0.5);
    const backPadMesh = makeMesh('medal_back_pad', backPadGeo, matBronzeDark);
    backPadMesh.position.set(0, L.medalCenterY, -L.halfT * 0.70);
    animGroup.add(markNamedPart(backPadMesh));
    backPadGeo.dispose();
    padGeo.dispose();

    const decalDia = L.rField * 1.66;
    mountSurfaceDecal('medal_front_decal', frontPadMesh, matDecalFront, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('medal_back_decal', backPadMesh, matDecalBack, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Sculpted Outer Bezel Rim Ring (proud of disc edge to frame silhouette)
    const bezelPts = [];
    const bezelN = lodSeg(28, 18);
    for (let i = 0; i < bezelN; i++) {
        const a = (i / bezelN) * Math.PI * 2;
        bezelPts.push([Math.cos(a) * L.rDisc * 0.99, Math.sin(a) * L.rDisc * 0.99, 0]);
    }
    const bezelGeo = bakeConvexEdgeHighlight(makeTaperedTube(bezelPts, 0.014 * S, bezelN, 8, {
        closed: true, profile: 'round', normalHint: [0, 0, 1]
    }));
    const bezelMesh = makeMesh('medal_outer_bezel', bezelGeo, matBronzeBright);
    bezelMesh.position.set(0, L.medalCenterY, 0);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    // 8 Perimeter Rim Beads & 4 Cardinal Accent Lugs (adds chunky vinyl_chibi detail from all 4 views)
    const beadGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i * 0.25 + 0.125) * Math.PI;
        const bead = makeMesh(`medal_rim_bead_${i + 1}`, beadGeo, matBronzeBright);
        bead.position.set(
            Math.cos(a) * L.rDisc * 0.87,
            L.medalCenterY + Math.sin(a) * L.rDisc * 0.87,
            L.halfT * 0.96
        );
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.discThick * 1.18, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const lug = makeMesh(`medal_cardinal_lug_${i + 1}`, lugGeo, matBronzeDark);
        lug.position.set(Math.cos(a) * L.rDisc * 1.02, L.medalCenterY + Math.sin(a) * L.rDisc * 1.02, 0);
        lug.rotation.z = a;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Top Crown Bail, Suspension Jump Ring, 3D Star Crest & core_pivot Energy Gem
    const bailCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.discThick * 1.12, 0.010 * S, 2, 2.35));
    const bailCollar = makeMesh('medal_bail_collar', bailCollarGeo, matBronzeMain);
    bailCollar.position.set(0, L.bailBaseY + 0.012 * S, 0);
    animGroup.add(markNamedPart(bailCollar));
    bailCollarGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rBailRing, Math.sin(a) * L.rBailRing, 0]);
    }
    const bailRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.0065 * S, 16, 8, {
        closed: true, profile: 'round', normalHint: [0, 0, 1]
    }));
    const bailRing = makeMesh('medal_bail_ring', bailRingGeo, matBronzeBright);
    bailRing.position.set(0, L.bailTopY, 0);
    animGroup.add(markNamedPart(bailRing));
    bailRingGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        const r = (i % 2 === 0 ? 0.028 : 0.013) * S;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.010 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2
    }));
    const starFront = makeMesh('medal_crown_star_front', starGeo, matBronzeBright);
    starFront.position.set(0, L.coreY, L.halfT * 0.92);
    animGroup.add(markNamedPart(starFront));
    const starBack = makeMesh('medal_crown_star_back', starGeo, matBronzeBright);
    starBack.position.set(0, L.coreY, -L.halfT * 0.92);
    animGroup.add(starBack);
    starGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('medal_crown_gem', gemGeo, matCoreGem);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    // 4. Optional Sculpted Laurel Wreath & Walnut/Velvet Display Plinth
    if (hasLaurelAndStand) {
        const leafPts = [
            [0, -0.022 * S],
            [0.012 * S, -0.008 * S],
            [0.013 * S, 0.008 * S],
            [0, 0.024 * S],
            [-0.013 * S, 0.008 * S],
            [-0.012 * S, -0.008 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.009 * S, 0.003 * S, {
            axis: 'z', bevelSegments: 2
        }));
        for (const [sideIdx, sideSign] of [-1, 1].entries()) {
            const sideTag = sideIdx === 0 ? 'r' : 'l';
            for (let k = 0; k < 4; k++) {
                const deg = -68 + k * 34;
                const rad = (deg * Math.PI) / 180;
                const rOrbit = L.rDisc * 1.045;
                const lx = sideSign * Math.cos(rad) * rOrbit;
                const ly = L.medalCenterY + Math.sin(rad) * rOrbit;
                const leaf = makeMesh(`medal_laurel_${sideTag}_${k + 1}`, leafGeo, matBronzeBright);
                leaf.position.set(lx, ly, 0);
                leaf.rotation.z = sideSign * (rad - Math.PI * 0.42);
                leaf.rotation.y = sideSign * 0.22;
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, 2.35, 0.92));
        const plinthBase = makeMesh('medal_stand_base', plinthBaseGeo, matStandWood);
        plinthBase.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(markNamedPart(plinthBase));
        plinthBaseGeo.dispose();

        const velvetGeo = makeRoundedBox(L.plinthW * 0.80, 0.014 * S, L.plinthD * 0.74, 0.005 * S, 2, 2.3);
        const velvetPad = makeMesh('medal_stand_velvet', velvetGeo, matStandVelvet);
        velvetPad.position.set(0, L.plinthH + 0.003 * S, 0);
        animGroup.add(markNamedPart(velvetPad));
        velvetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.46, L.plinthH * 0.46, 0.009 * S, 0.003 * S, 2, 2.3));
        const plaqueMesh = makeMesh('medal_stand_plaque', plaqueGeo, matBronzeBright);
        plaqueMesh.position.set(0, L.plinthH * 0.48, L.plinthD * 0.48 + 0.003 * S);
        plaqueMesh.rotation.x = -0.10;
        animGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();

        for (const [si, sx] of [-1, 1].entries()) {
            const tag = si === 0 ? 'r' : 'l';
            const prongPts = [
                [sx * L.rDisc * 0.34, L.plinthH * 0.65, 0],
                [sx * L.rDisc * 0.40, L.plinthH + 0.022 * S, 0],
                [sx * L.rDisc * 0.44, L.medalCenterY - L.rDisc * 0.82, 0]
            ];
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.011 * S, 0.010 * S, 0.008 * S], 8, 8, {
                profile: 'round', normalHint: [0, 0, 1]
            }));
            animGroup.add(makeMesh(`medal_stand_cradle_${tag}`, prongGeo, matBronzeMain));
            prongGeo.dispose();
        }
    }

    // 5. Optional Award Ribbon Clasp Bar & Sculpted V-Folded Grosgrain Ribbon Drape
    if (hasRibbonDrape) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.claspW, L.claspH, L.claspD, 0.006 * S, 2, 2.3));
        const claspBar = makeMesh('medal_ribbon_clasp', claspGeo, matBronzeBright);
        claspBar.position.set(0, L.claspY, 0);
        animGroup.add(markNamedPart(claspBar));
        claspGeo.dispose();

        const capGeo = new THREE.SphereGeometry(L.claspH * 0.52, 8, 6);
        for (const [ci, cx] of [-1, 1].entries()) {
            const cap = makeMesh(`medal_clasp_cap_${ci === 0 ? 'r' : 'l'}`, capGeo, matBronzeMain);
            cap.position.set(cx * (L.claspW * 0.5 + 0.004 * S), L.claspY, 0);
            animGroup.add(cap);
        }
        capGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.claspW * 0.42, L.claspH * 1.24, L.claspD * 1.28, 0.006 * S, 2, 2.35));
        const knotMesh = makeMesh('medal_ribbon_knot', knotGeo, matRibbon);
        knotMesh.position.set(0, L.claspY + 0.002 * S, 0);
        animGroup.add(markNamedPart(knotMesh));
        knotGeo.dispose();

        const ribW = L.claspW * 0.34;
        const ribThick = 0.009 * S;
        for (const [ri, rx] of [-1, 1].entries()) {
            const rTag = ri === 0 ? 'r' : 'l';
            const ribPts = [
                [rx * L.claspW * 0.16, L.claspY + 0.004 * S, 0],
                [rx * L.claspW * 0.44, L.claspY + 0.068 * S, 0.008 * S],
                [rx * L.claspW * 0.62, L.ribbonTopY, -0.006 * S],
                [rx * L.claspW * 0.48, L.ribbonTopY + 0.018 * S, -0.044 * S],
                [rx * L.claspW * 0.22, L.claspY + 0.052 * S, -0.048 * S]
            ];
            const ribGeo = makeTaperedTube(ribPts, ribThick, 14, 8, {
                profile: 'ribbon',
                aspect: ribW / ribThick,
                normalHint: [0, 0, 1]
            });
            animGroup.add(markNamedPart(makeMesh(`medal_ribbon_strap_${rTag}`, ribGeo, matRibbon)));
            ribGeo.dispose();

            const stripePts = ribPts.map(([px, py, pz]) => [px, py, pz + 0.0045 * S]);
            const stripeGeo = makeTaperedTube(stripePts, 0.0042 * S, 12, 6, {
                profile: 'ribbon',
                aspect: 2.2,
                normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`medal_ribbon_trim_${rTag}`, stripeGeo, matBronzeBright));
            stripeGeo.dispose();
        }

        const neckArchPts = [
            [-L.claspW * 0.50, L.ribbonTopY + 0.016 * S, -0.042 * S],
            [-L.claspW * 0.22, L.ribbonTopY + 0.028 * S, -0.056 * S],
            [0, L.ribbonTopY + 0.032 * S, -0.060 * S],
            [L.claspW * 0.22, L.ribbonTopY + 0.028 * S, -0.056 * S],
            [L.claspW * 0.50, L.ribbonTopY + 0.016 * S, -0.042 * S]
        ];
        const neckArchGeo = makeTaperedTube(neckArchPts, ribThick * 0.95, 12, 8, {
            profile: 'ribbon',
            aspect: ribW / ribThick,
            normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh('medal_ribbon_neck_arch', neckArchGeo, matRibbon));
        neckArchGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.medalCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bronze_medal_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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