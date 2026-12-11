// Asset: arena_gold_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'arena_gold_coin',
    name: 'Arena Gold Coin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'currency_coin'],
    sceneTags: ['coin', 'gold', 'arena', 'loot', 'pickup', 'currency', 'gladiator', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasLaurelCradle: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Arena Gold',
            values: { rarity: 'legendary', accentColor: '', coinThickness: 1.0, hasLaurelCradle: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Bronze Token',
            values: { rarity: 'common', accentColor: '', coinThickness: 0.75, hasLaurelCradle: false, hasOrbitRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Champion Medallion',
            values: { rarity: 'legendary', accentColor: '', coinThickness: 1.35, hasLaurelCradle: true, hasOrbitRing: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Silver Valor',
            values: { rarity: 'rare', accentColor: '#00E5FF', coinThickness: 1.15, hasLaurelCradle: true, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Pedestal Mint',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', coinThickness: 1.05, hasLaurelCradle: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'arena_laurel_trophy',
        'gladiator_loot_chest',
        'champion_ruby_medallion',
        'arena_silver_token'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.75, 1.35, 1.0);
    const hasLaurelCradle = options.hasLaurelCradle !== undefined ? Boolean(options.hasLaurelCradle) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coinThickness, hasLaurelCradle, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        common: { coin: '#C87D42', trim: '#8F5327', enamel: '#463326', velvet: '#3B6E52', gem: '#FF9E2C', decalBg: '#B86E35', decalInk: '#FFF0D4' },
        rare: { coin: '#C6D2E0', trim: '#8392A6', enamel: '#2E3A4C', velvet: '#2F6FD6', gem: '#00E5FF', decalBg: '#AEBCCF', decalInk: '#F4F9FF' },
        legendary: { coin: '#E8B84B', trim: '#B98225', enamel: '#4A2C22', velvet: '#B83242', gem: '#FF3B6B', decalBg: '#D8A438', decalInk: '#FFF6D8' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rCoin = 0.188 * S;
    const plinthH = 0.054 * S;
    const coinCenterY = hasLaurelCradle ? (plinthH + rCoin - 0.016 * S) : (rCoin + 0.010 * S);

    const L = strictLayout({
        S,
        rCoin,
        rField: 0.138 * S,
        rEnamelIn: 0.134 * S,
        rEnamelOut: 0.156 * S,
        rRimIn: 0.150 * S,
        coinHalfT: 0.025 * S * coinThickness,
        fieldHalfT: 0.017 * S * coinThickness,
        plinthH,
        rPlinth: 0.162 * S,
        coinCenterY,
        crownY: coinCenterY + rCoin + 0.018 * S,
        rGem: 0.024 * S,
        rOrbit: 0.268 * S,
        rOrbitTube: 0.0075 * S
    });

    const matCoinGold = makeMat('mat_coin_gold', 'primary_surface', {
        color: pal.coin,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        aoAxis: 'radial_y',
        weathering: roleProfile.weatheringPreset
    });
    const matCoinTrim = makeMat('mat_coin_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'metal',
        aoAxis: 'radial_y'
    });
    const matEnamel = makeMat('mat_coin_enamel', 'secondary_trim', {
        color: pal.enamel,
        roughness: 0.74,
        metalness: 0.06,
        aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_coin_hardware', 'metal_hardware', {
        color: '#48505C',
        roughness: 0.30,
        metalness: 0.55,
        hdrMetalness: 0.88
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: '#7A828E',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGemCore = makeMat('mat_arena_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.22,
        hdrClearcoat: 0.85,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matOrbitRing = makeMat('mat_orbit_halo', 'emissive_core', {
        color: pal.coin,
        roughness: 0.22,
        metalness: 0.45,
        aoAxis: 'radial_y',
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.25 : 0.25,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_coin_decal_front', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.032, w * 0.024]);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Crossed arena swords silhouette
        ctx.save();
        ctx.translate(cx, cy);
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.rotate(sgn * 0.62);
            ctx.fillStyle = pal.decalInk;
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.56);
            ctx.lineTo(w * 0.036, -rad * 0.36);
            ctx.lineTo(w * 0.024, rad * 0.24);
            ctx.lineTo(-w * 0.024, rad * 0.24);
            ctx.lineTo(-w * 0.036, -rad * 0.36);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = pal.trim;
            ctx.fillRect(-w * 0.075, rad * 0.18, w * 0.15, w * 0.036);
            ctx.fillRect(-w * 0.020, rad * 0.21, w * 0.040, rad * 0.20);
            ctx.restore();
        }
        ctx.restore();

        // Center heraldic shield + star
        ctx.fillStyle = pal.enamel;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.26);
        ctx.lineTo(cx + rad * 0.24, cy - rad * 0.16);
        ctx.lineTo(cx + rad * 0.18, cy + rad * 0.14);
        ctx.lineTo(cx, cy + rad * 0.28);
        ctx.lineTo(cx - rad * 0.18, cy + rad * 0.14);
        ctx.lineTo(cx - rad * 0.24, cy - rad * 0.16);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.022;
        ctx.stroke();

        ctx.fillStyle = pal.decalInk;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.14 : rad * 0.055;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 512, roughness: 0.30, metalness: 0.45, clipCircle: true });

    const matDecalBack = makeCanvasDecal('mat_coin_decal_back', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        // Laurel wreath arcs
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, Math.PI * 0.22, Math.PI * 0.82);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.68, Math.PI * 1.18, Math.PI * 1.78);
        ctx.stroke();

        // Colosseum triple-arch emblem
        ctx.fillStyle = pal.enamel;
        ctx.fillRect(cx - rad * 0.44, cy - rad * 0.08, rad * 0.88, rad * 0.32);
        ctx.fillStyle = pal.decalInk;
        for (const ox of [-0.26, 0, 0.26]) {
            ctx.beginPath();
            ctx.arc(cx + ox * rad, cy + rad * 0.06, rad * 0.095, Math.PI, 0);
            ctx.lineTo(cx + ox * rad + rad * 0.095, cy + rad * 0.24);
            ctx.lineTo(cx + ox * rad - rad * 0.095, cy + rad * 0.24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = pal.decalInk;
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA', cx, cy - rad * 0.28, w * 0.62);
    }, { size: 512, roughness: 0.32, metalness: 0.45, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(p.coin);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_coin_enamel) matByName.mat_coin_enamel.color.set(p.enamel);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
        if (matByName.mat_arena_gem) {
            matByName.mat_arena_gem.color.set(g);
            setDayEmissive(matByName.mat_arena_gem, g, 0.32);
            setNightEmissive(matByName.mat_arena_gem, g, 1.45);
        }
        if (matByName.mat_orbit_halo) {
            matByName.mat_orbit_halo.color.set(p.coin);
            setDayEmissive(matByName.mat_orbit_halo, g, 0.25);
            setNightEmissive(matByName.mat_orbit_halo, g, 1.25);
        }
    });

    const coinBodyGroup = makeGroup('arena_coin_body_group');
    animGroup.add(coinBodyGroup);

    // Primary: Recessed flat inner coin disc (watertight lathe aligned to Z)
    const faceCoreGeo = makeLatheProfile([
        [0, -L.fieldHalfT],
        [L.rField, -L.fieldHalfT],
        [L.rField + 0.008 * S, -L.fieldHalfT * 0.72],
        [L.rField + 0.008 * S, L.fieldHalfT * 0.72],
        [L.rField, L.fieldHalfT],
        [0, L.fieldHalfT]
    ], lodSeg(22, 14));
    const faceCoreMesh = markNamedPart(makeMesh('coin_face_core', faceCoreGeo, matCoinTrim));
    faceCoreMesh.rotation.x = Math.PI * 0.5;
    faceCoreMesh.position.set(0, L.coinCenterY, 0);
    coinBodyGroup.add(faceCoreMesh);
    faceCoreGeo.dispose();

    // Primary: Chunky beveled outer coin rim
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimIn, -L.fieldHalfT * 0.65],
        [L.rRimIn, -L.coinHalfT * 0.92],
        [L.rRimIn + 0.010 * S, -L.coinHalfT],
        [L.rCoin - 0.010 * S, -L.coinHalfT],
        [L.rCoin, -L.coinHalfT * 0.74],
        [L.rCoin, L.coinHalfT * 0.74],
        [L.rCoin - 0.010 * S, L.coinHalfT],
        [L.rRimIn + 0.010 * S, L.coinHalfT],
        [L.rRimIn, L.coinHalfT * 0.92],
        [L.rRimIn, L.fieldHalfT * 0.65]
    ], lodSeg(26, 16)));
    const rimMesh = markNamedPart(makeMesh('coin_outer_rim', rimGeo, matCoinGold));
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.coinCenterY, 0);
    coinBodyGroup.add(rimMesh);
    rimGeo.dispose();

    // Secondary: Matte dark enamel accent ring framing front and back faces
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const y0 = L.fieldHalfT - 0.003 * S;
        const y1 = L.fieldHalfT + 0.004 * S;
        const enGeo = makeLatheProfile([
            [L.rEnamelIn, y0],
            [L.rEnamelOut, y0],
            [L.rEnamelOut, y1],
            [L.rEnamelIn + 0.003 * S, y1],
            [L.rEnamelIn, y0]
        ], lodSeg(20, 14));
        const enMesh = makeMesh(`coin_enamel_ring_${tag}`, enGeo, matEnamel);
        enMesh.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        enMesh.position.set(0, L.coinCenterY, 0);
        coinBodyGroup.add(enMesh);
        enGeo.dispose();
    }

    // Secondary: 8 chunky milled edge lugs around outer perimeter
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, L.coinHalfT * 1.72, 0.006 * S, 1, 2.4));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const lug = makeMesh(`coin_edge_lug_${i + 1}`, lugGeo, matCoinGold);
        const rPlace = L.rCoin - 0.002 * S;
        lug.position.set(Math.cos(ang) * rPlace, L.coinCenterY + Math.sin(ang) * rPlace, 0);
        lug.rotation.z = ang + Math.PI * 0.5;
        coinBodyGroup.add(lug);
    }
    lugGeo.dispose();

    // Tertiary: 4 cardinal hardware rivets straddling the rim
    const rivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.coinHalfT * 2.18, 0.005 * S, 1, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rStud = (L.rRimIn + L.rCoin) * 0.5;
        const rivet = makeMesh(`coin_rim_rivet_${i + 1}`, rivetGeo, matHardware);
        rivet.position.set(Math.cos(ang) * rStud, L.coinCenterY + Math.sin(ang) * rStud, 0);
        rivet.rotation.z = ang;
        coinBodyGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Surface Decals: Front (+Z) & Back (-Z) circular embossed artwork (strictly <= flatCapDiameter * 0.92)
    const decalDiam = L.rField * 1.78;
    mountSurfaceDecal('coin_emblem_front', faceCoreMesh, matDecalFront, [decalDiam, decalDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: coinBodyGroup
    });
    mountSurfaceDecal('coin_emblem_back', faceCoreMesh, matDecalBack, [decalDiam, decalDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: coinBodyGroup
    });

    // Core Pivot (energy_core): Top Heraldic Crown Setting + Faceted Arena Gem
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    const crownBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, L.coinHalfT * 1.55, 0.010 * S, 1, 2.4));
    const crownBezel = markNamedPart(makeMesh('coin_crown_bezel', crownBezelGeo, matCoinGold));
    crownBezel.position.set(0, -0.008 * S, 0);
    corePivot.add(crownBezel);
    crownBezelGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = markNamedPart(makeMesh('coin_crown_gem', gemGeo, matGemCore));
    gemMesh.position.set(0, 0.012 * S, 0);
    gemMesh.scale.set(0.88, 1.25, 0.78);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Optional Structure 1: Arena Stone & Brass Laurel Cradle
    if (hasLaurelCradle) {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 + Math.PI / 8;
            octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
        }
        const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.008 * S, {
            axis: 'y',
            bevelSegments: 2
        }));
        const plinthMesh = markNamedPart(makeMesh('cradle_plinth_base', plinthGeo, matStone));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        coinBodyGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimPts = octPts.map(([x, y]) => [x * 0.88, y * 0.88]);
        const trimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimPts, 0.016 * S, 0.004 * S, {
            axis: 'y',
            bevelSegments: 2
        }));
        const trimMesh = makeMesh('cradle_plinth_collar', trimGeo, matCoinTrim);
        trimMesh.position.set(0, L.plinthH + 0.005 * S, 0);
        coinBodyGroup.add(trimMesh);
        trimGeo.dispose();

        const velvetGeo = makeRoundedBox(0.165 * S, 0.022 * S, 0.095 * S, 0.007 * S, 1, 2.4);
        const velvetMesh = makeMesh('cradle_velvet_pad', velvetGeo, matVelvet);
        velvetMesh.position.set(0, L.plinthH + 0.014 * S, 0);
        coinBodyGroup.add(velvetMesh);
        velvetGeo.dispose();

        // Twin curved brass laurel-leaf cradle brackets gripping lower coin rim
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const ang = -Math.PI * 0.5 + sgn * (0.24 + t * 0.92);
                const rClaw = L.rCoin + 0.009 * S + (1 - t) * 0.006 * S;
                pts.push([Math.cos(ang) * rClaw, L.coinCenterY + Math.sin(ang) * rClaw, 0]);
            }
            const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                pts,
                [0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.006 * S],
                12,
                6,
                { profile: 'strap', aspect: 1.55, normalHint: [0, 0, 1] }
            ));
            const clawMesh = markNamedPart(makeMesh(`cradle_laurel_claw_${sideTag}`, clawGeo, matCoinGold));
            coinBodyGroup.add(clawMesh);
            clawGeo.dispose();
        }

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4));
        const plaqueFront = makeMesh('cradle_front_plaque', plaqueGeo, matCoinGold);
        plaqueFront.position.set(0, L.plinthH * 0.48, L.rPlinth * 0.91);
        coinBodyGroup.add(plaqueFront);
        plaqueGeo.dispose();

        const rearBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.3));
        for (const [bt, bx] of [['l', 0.048], ['r', -0.048]]) {
            const bolt = makeMesh(`cradle_rear_bolt_${bt}`, rearBoltGeo, matHardware);
            bolt.position.set(bx * S, L.plinthH * 0.50, -L.rPlinth * 0.90);
            coinBodyGroup.add(bolt);
        }
        rearBoltGeo.dispose();
    }

    // Optional Structure 2: Tilted Orbiting Halo Ring & Diamond Sparks (ringInnerR >= maxBodyOuterR + 0.025*S)
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.8 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.30, 0, -0.20] });

        const orbitPts = [];
        const segCount = lodSeg(24, 16);
        for (let i = 0; i < segCount; i++) {
            const a = (i / segCount) * Math.PI * 2;
            orbitPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const orbitGeo = makeTaperedTube(orbitPts, L.rOrbitTube, segCount, 6, {
            closed: true,
            profile: 'd_trim',
            normalHint: [0, 1, 0]
        });
        const orbitMesh = markNamedPart(makeMesh('coin_orbit_halo', orbitGeo, matOrbitRing, false));
        orbitMesh.userData.allowFloat = true;
        ringOffset.add(orbitMesh);
        orbitGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const spark = makeMesh(`coin_orbit_spark_${i + 1}`, sparkGeo, matGemCore, false);
            spark.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            spark.scale.set(0.75, 1.35, 0.75);
            spark.userData.allowFloat = true;
            ringOffset.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(coinBodyGroup, {
        name: 'col_arena_coin_main',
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