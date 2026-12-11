// Asset: star_coin_collectible | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'star_coin_collectible',
    name: 'Star Coin Collectible',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_token', 'powerup_relic'],
    sceneTags: ['coin', 'star', 'collectible', 'pickup', 'powerup', 'gold', 'arcade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'gold', options: ['bronze', 'silver', 'gold', 'starlight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.10 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Star Coin', values: { rarity: 'gold', accentColor: '', coinThickness: 1.0, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Bronze Token', values: { rarity: 'bronze', accentColor: '', coinThickness: 0.75, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Sovereign Coin', values: { rarity: 'starlight', accentColor: '', coinThickness: 1.35, hasOrbitRing: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Starlight Coin', values: { rarity: 'starlight', accentColor: '#00E5FF', coinThickness: 1.05, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Silver Medallion', values: { rarity: 'silver', accentColor: '#FF9E2C', coinThickness: 1.15, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'crown_trophy_pickup', 'arcade_gem_cluster', 'mystery_star_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['bronze', 'silver', 'gold', 'starlight'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.75, 1.35, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coinThickness, hasOrbitRing, nightMode, scale: S });

    const roleRarityMap = { bronze: 'common', silver: 'rare', gold: 'epic', starlight: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: roleRarityMap[rarity] || 'epic'
    });

    const PALETTES = {
        bronze: { coin: '#C47B46', trim: '#8F532A', star: '#E09A5E', core: '#FF9E2C', velvet: '#6B2B38', plinth: '#5D6470', ring: '#D49A6A' },
        silver: { coin: '#C2CDD8', trim: '#8492A4', star: '#E4ECF4', core: '#00E5FF', velvet: '#274472', plinth: '#525964', ring: '#B8C4D0' },
        gold: { coin: '#E8B844', trim: '#B88324', star: '#FFD55C', core: '#FF9E2C', velvet: '#9E2A3B', plinth: '#5A616E', ring: '#F2C95D' },
        starlight: { coin: '#E6C25A', trim: '#9872C8', star: '#FFF0A6', core: '#00E5FF', velvet: '#3B2868', plinth: '#4A5160', ring: '#9EE8FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.gold;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        plinthH: 0.052 * S,
        rPlinth: 0.162 * S,
        cradleW: 0.168 * S,
        cradleH: 0.034 * S,
        cradleD: 0.082 * S * Math.max(1.0, coinThickness * 0.92),
        rCoin: 0.190 * S,
        rInnerField: 0.146 * S,
        rPlate: 0.140 * S,
        coinDepth: 0.056 * S * coinThickness,
        halfD: 0.028 * S * coinThickness,
        fieldZ: 0.0175 * S * coinThickness,
        coinCenterY: (0.052 + 0.190 - 0.014) * S,
        rStarOuter: 0.094 * S,
        rStarInner: 0.044 * S,
        starThick: 0.018 * S * Math.max(0.85, coinThickness * 0.92),
        rGemOuter: 0.046 * S,
        rGemInner: 0.022 * S,
        gemThick: 0.016 * S,
        rOrbitInner: 0.242 * S,
        rOrbitOuter: 0.256 * S,
        orbitBandH: 0.014 * S
    });

    const matPlinth = makeMat('mat_coin_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_coin_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCoin = makeMat('mat_coin_body', 'primary_surface', {
        color: pal.coin, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_coin_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matStar = makeMat('mat_coin_star', 'secondary_trim', {
        color: pal.star, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_star_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matOrbit = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y',
        emissive: coreHex, emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    const matMintDecal = makeCanvasDecal('mat_coin_mint_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF3C4';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 243, 196, 0.72)';
        ctx.lineWidth = w * 0.010;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const px = cx + Math.cos(ang) * r * 0.83;
            const py = cy + Math.sin(ang) * r * 0.83;
            ctx.fillStyle = i % 4 === 0 ? '#FFFFFF' : '#FFE08A';
            ctx.beginPath();
            ctx.arc(px, py, i % 4 === 0 ? w * 0.020 : w * 0.011, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.42,
        dayEmissive: '#FFE08A', dayEmissiveIntensity: 0.0,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_coin_plinth) matByName.mat_coin_plinth.color.set(p.plinth);
        if (matByName.mat_coin_velvet) matByName.mat_coin_velvet.color.set(p.velvet);
        if (matByName.mat_coin_body) matByName.mat_coin_body.color.set(p.coin);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_coin_star) matByName.mat_coin_star.color.set(p.star);
        if (matByName.mat_star_core) {
            matByName.mat_star_core.color.set(g);
            setDayEmissive(matByName.mat_star_core, g, 0.32);
            setNightEmissive(matByName.mat_star_core, g, 1.45);
        }
        if (matByName.mat_orbit_ring) {
            matByName.mat_orbit_ring.color.set(p.ring);
            setDayEmissive(matByName.mat_orbit_ring, g, 0.08);
            setNightEmissive(matByName.mat_orbit_ring, g, 0.55);
        }
        if (matByName.mat_coin_mint_decal) {
            setNightEmissive(matByName.mat_coin_mint_decal, g, 0.45);
        }
    });

    // 1. Sculpted Display Plinth & Velvet Cradle (solid floor contact at y = 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.88, L.plinthH * 0.48], [L.rPlinth * 0.84, L.plinthH * 0.82],
        [L.rPlinth * 0.76, L.plinthH], [0, L.plinthH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('coin_plinth_base', plinthGeo, matPlinth)));
    plinthGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.85, L.plinthH * 0.44], [L.rPlinth * 0.94, L.plinthH * 0.48],
        [L.rPlinth * 0.94, L.plinthH * 0.68], [L.rPlinth * 0.85, L.plinthH * 0.72]
    ], 16));
    animGroup.add(makeMesh('coin_plinth_collar', plinthCollarGeo, matTrim));
    plinthCollarGeo.dispose();

    const cradleGeo = makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.008 * S, 2, 2.4);
    const cradleMesh = makeMesh('coin_velvet_cradle', cradleGeo, matVelvet);
    cradleMesh.position.set(0, L.plinthH + L.cradleH * 0.32, 0);
    animGroup.add(markNamedPart(cradleMesh));
    cradleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`coin_plinth_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(Math.cos(ang) * L.rPlinth * 0.88, L.plinthH * 0.58, Math.sin(ang) * L.rPlinth * 0.88);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 2. Primary Coin Disc (double-recessed watertight lathe rotated to face +Z/-Z)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.fieldZ],
        [L.rInnerField, -L.fieldZ],
        [L.rInnerField + 0.009 * S, -L.halfD * 0.94],
        [L.rCoin - 0.012 * S, -L.halfD],
        [L.rCoin, -L.halfD * 0.72],
        [L.rCoin, L.halfD * 0.72],
        [L.rCoin - 0.012 * S, L.halfD],
        [L.rInnerField + 0.009 * S, L.halfD * 0.94],
        [L.rInnerField, L.fieldZ],
        [0, L.fieldZ]
    ], 28));
    const coinRim = makeMesh('coin_outer_rim', rimGeo, matCoin);
    coinRim.rotation.x = Math.PI * 0.5;
    coinRim.position.set(0, L.coinCenterY, 0);
    animGroup.add(markNamedPart(coinRim));
    rimGeo.dispose();

    // Recessed front & back medallion field plates + circular mint decals
    const plateGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rPlate, -0.004 * S], [L.rPlate, 0.004 * S], [0, 0.004 * S]
    ], 24);
    const plateF = makeMesh('coin_field_plate_f', plateGeo, matTrim);
    plateF.rotation.x = Math.PI * 0.5;
    plateF.position.set(0, L.coinCenterY, L.fieldZ + 0.002 * S);
    animGroup.add(plateF);

    const plateB = makeMesh('coin_field_plate_b', plateGeo, matTrim);
    plateB.rotation.x = Math.PI * 0.5;
    plateB.position.set(0, L.coinCenterY, -(L.fieldZ + 0.002 * S));
    animGroup.add(plateB);
    plateGeo.dispose();

    const decalDiam = L.rPlate * 1.80;
    mountSurfaceDecal('coin_front_mint_decal', plateF, matMintDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('coin_back_mint_decal', plateB, matMintDecal, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Raised inner bezel filigree rings on front & back
    const innerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerField * 0.89, -0.004 * S], [L.rInnerField * 0.97, -0.004 * S],
        [L.rInnerField * 0.97, 0.006 * S], [L.rInnerField * 0.91, 0.008 * S],
        [L.rInnerField * 0.89, 0.006 * S]
    ], 24));
    const innerRingF = makeMesh('coin_inner_ring_f', innerRingGeo, matStar);
    innerRingF.rotation.x = Math.PI * 0.5;
    innerRingF.position.set(0, L.coinCenterY, L.fieldZ + 0.006 * S);
    animGroup.add(innerRingF);

    const innerRingB = makeMesh('coin_inner_ring_b', innerRingGeo, matStar);
    innerRingB.rotation.x = -Math.PI * 0.5;
    innerRingB.position.set(0, L.coinCenterY, -(L.fieldZ + 0.006 * S));
    animGroup.add(innerRingB);
    innerRingGeo.dispose();

    // 3. Tactile Perimeter Reeding Ribs & 3 Cardinal Rim Clasps (4-view & top-down detail)
    const reedGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.coinDepth * 0.82, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const reed = makeMesh(`coin_reed_${i + 1}`, reedGeo, matTrim);
        reed.position.set(
            Math.cos(ang) * (L.rCoin - 0.003 * S),
            L.coinCenterY + Math.sin(ang) * (L.rCoin - 0.003 * S),
            0
        );
        reed.rotation.z = ang;
        animGroup.add(reed);
    }
    reedGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, L.coinDepth + 0.014 * S, 0.006 * S, 2, 2.4));
    for (const [tag, ang] of [['e', 0], ['n', Math.PI * 0.5], ['w', Math.PI]]) {
        const clasp = makeMesh(`coin_clasp_${tag}`, claspGeo, matTrim);
        clasp.position.set(
            Math.cos(ang) * (L.rCoin - 0.004 * S),
            L.coinCenterY + Math.sin(ang) * (L.rCoin - 0.004 * S),
            0
        );
        clasp.rotation.z = ang;
        animGroup.add(markNamedPart(clasp));
    }
    claspGeo.dispose();

    // 4. Core Pivot (Hero 5-Point Star Emblems + Faceted Glowing Star Core Gems on +Z & -Z)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    });

    const starPts = [];
    const gemPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        const rS = i % 2 === 0 ? L.rStarOuter : L.rStarInner;
        const rG = i % 2 === 0 ? L.rGemOuter : L.rGemInner;
        starPts.push([Math.cos(ang) * rS, Math.sin(ang) * rS]);
        gemPts.push([Math.cos(ang) * rG, Math.sin(ang) * rG]);
    }

    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.starThick, 0.0045 * S, {
        axis: 'z', cornerRadius: 0.005 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const starFront = makeMesh('star_emblem_front', starGeo, matStar);
    starFront.position.set(0, 0, L.fieldZ + 0.006 * S);
    corePivot.add(markNamedPart(starFront));

    const starBack = makeMesh('star_emblem_back', starGeo, matStar);
    starBack.position.set(0, 0, -(L.fieldZ + 0.006 * S));
    corePivot.add(markNamedPart(starBack));
    starGeo.dispose();

    const gemRaw = makeBeveledExtrude(gemPts, L.gemThick, 0.005 * S, {
        axis: 'z', cornerRadius: 0.002 * S, cornerSegments: 1, bevelSegments: 1
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw, true));
    const gemFront = makeMesh('star_core_gem_f', gemGeo, matCore);
    gemFront.position.set(0, 0, L.fieldZ + 0.012 * S);
    corePivot.add(markNamedPart(gemFront));

    const gemBack = makeMesh('star_core_gem_b', gemGeo, matCore);
    gemBack.position.set(0, 0, -(L.fieldZ + 0.012 * S));
    corePivot.add(markNamedPart(gemBack));
    gemGeo.dispose();

    // 5. Optional Structure Feature: Royal Top Crest Crown + Orbiting Halo Ring & Starlets
    if (hasOrbitRing) {
        const crownPts = [
            [-0.042 * S, 0],
            [0.042 * S, 0],
            [0.052 * S, 0.036 * S],
            [0.022 * S, 0.020 * S],
            [0, 0.046 * S],
            [-0.022 * S, 0.020 * S],
            [-0.052 * S, 0.036 * S]
        ];
        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.022 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
        }));
        const crownMesh = makeMesh('coin_crown_fin', crownGeo, matStar);
        crownMesh.position.set(0, L.coinCenterY + L.rCoin - 0.006 * S, 0);
        animGroup.add(markNamedPart(crownMesh));
        crownGeo.dispose();

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.80 }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.20, 0, 0.10], [0, 0, 0]);

        const orbitGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rOrbitInner, -L.orbitBandH * 0.40],
            [L.rOrbitOuter, -L.orbitBandH * 0.50],
            [L.rOrbitOuter + 0.004 * S, 0],
            [L.rOrbitOuter, L.orbitBandH * 0.50],
            [L.rOrbitInner, L.orbitBandH * 0.40],
            [L.rOrbitInner, -L.orbitBandH * 0.40]
        ], 28));
        const orbitMesh = makeMesh('coin_orbit_ring', orbitGeo, matOrbit);
        orbitMesh.userData.allowFloat = true;
        ring1Offset.add(markNamedPart(orbitMesh));
        orbitGeo.dispose();

        const pipRaw = new THREE.OctahedronGeometry(0.016 * S, 0);
        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(pipRaw, true));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const rMid = (L.rOrbitInner + L.rOrbitOuter) * 0.5;
            const pip = makeMesh(`orbit_star_${i + 1}`, pipGeo, matCore);
            pip.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
            pip.userData.allowFloat = true;
            ring1Offset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_star_coin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}