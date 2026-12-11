// Asset: arena_silver_coin | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Upright stylized arena silver medallion coin with milled bezel, dual-face minted crest decals, faceted top core gem, optional travertine plinth, and orbiting champion ring.
// Hardware: handheld_showcase | core_pivot (energy_core) + ring_1_pivot (vfx_spinner) | socket_pickup_center (pickup)

export const meta = {
    id: 'arena_silver_coin',
    name: 'Arena Silver Coin',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_token'],
    sceneTags: ['coin', 'silver', 'arena', 'currency', 'medallion', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        hasArenaPlinth: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Champion Silver Coin', values: { rarity: 'epic', accentColor: '', coinThickness: 1.0, hasArenaPlinth: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Arena Token', values: { rarity: 'common', accentColor: '', coinThickness: 0.75, hasArenaPlinth: false, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Colosseum Medallion', values: { rarity: 'legendary', accentColor: '', coinThickness: 1.35, hasArenaPlinth: true, hasOrbitRing: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Arena Relic', values: { rarity: 'epic', accentColor: '#00E5FF', coinThickness: 1.05, hasArenaPlinth: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Battle Drachma', values: { rarity: 'rare', accentColor: '#FF9E2C', coinThickness: 0.90, hasArenaPlinth: false, hasOrbitRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'gladiator_arena_shield', 'champion_laurel_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.75, 1.35, 1.0);
    const hasArenaPlinth = options.hasArenaPlinth !== undefined ? Boolean(options.hasArenaPlinth) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, coinThickness, hasArenaPlinth, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { silver: '#BCC6D2', recess: '#6C7684', trim: '#9DA8B6', gem: '#5CD6FF', cloth: '#525964', stone: '#8E887E' },
        rare: { silver: '#CBD6E4', recess: '#5E6B7C', trim: '#D4A24C', gem: '#2F81F7', cloth: '#2F5FA8', stone: '#8A847A' },
        epic: { silver: '#D4DFEC', recess: '#5A6578', trim: '#D9A74A', gem: '#00E5FF', cloth: '#B83444', stone: '#948B7E' },
        legendary: { silver: '#E2EBF5', recess: '#4D586B', trim: '#E8BC52', gem: '#FF9E2C', cloth: '#C93B4B', stone: '#9B9080' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = hasArenaPlinth ? 0.056 * S : 0;
    const rCoin = 0.175 * S;
    const rField = 0.132 * S;
    const coinT = 0.044 * S * coinThickness;
    const fieldT = Math.max(0.018 * S, coinT - 0.018 * S);
    const coinCenterY = plinthH + rCoin - (hasArenaPlinth ? 0.012 * S : 0);
    const crownH = 0.042 * S;
    const crownY = coinCenterY + rCoin + 0.014 * S;
    const rOrbit = rCoin + crownH + 0.038 * S;

    const L = strictLayout({
        S, plinthH, rCoin, rField, coinT, fieldT, coinCenterY, crownH, crownY, rOrbit,
        rPlinth: 0.145 * S, rGem: 0.021 * S, rStud: 0.010 * S, rRingTube: 0.007 * S,
        hasArenaPlinth: hasArenaPlinth ? 1 : 0,
        hasOrbitRing: hasOrbitRing ? 1 : 0
    });

    const matSilver = makeMat('mat_coin_silver', 'primary_surface', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRecess = makeMat('mat_coin_recess', 'secondary_trim', {
        color: pal.recess, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.74,
        microKind: 'metal'
    });
    const matTrim = makeMat('mat_coin_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
    });
    const matGem = makeMat('mat_core_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matOrbit = makeMat('mat_orbit_ring', 'emissive_core', {
        color: pal.trim, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_y',
        emissive: gemHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_coin_front_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.47;
        const grad = ctx.createRadialGradient(cx, cy - rad * 0.15, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#9DAAC0');
        grad.addColorStop(0.65, '#687588');
        grad.addColorStop(1, '#444E5E');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E5EEF8';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D9A74A';
        ctx.lineWidth = w * 0.012;
        ctx.setLineDash([w * 0.025, w * 0.018]);
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.81, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Crossed gladiator blades silhouette
        ctx.save();
        ctx.translate(cx, cy - h * 0.02);
        for (const sgn of [-1, 1]) {
            ctx.save();
            ctx.rotate(sgn * 0.62);
            ctx.fillStyle = '#EEF5FC';
            ctx.beginPath();
            ctx.moveTo(0, -rad * 0.52);
            ctx.lineTo(w * 0.042, -rad * 0.34);
            ctx.lineTo(w * 0.032, rad * 0.18);
            ctx.lineTo(-w * 0.032, rad * 0.18);
            ctx.lineTo(-w * 0.042, -rad * 0.34);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#D9A74A';
            ctx.fillRect(-w * 0.085, rad * 0.15, w * 0.17, h * 0.036);
            ctx.fillRect(-w * 0.024, rad * 0.18, w * 0.048, h * 0.12);
            ctx.restore();
        }
        // Central arena buckler emblem
        ctx.fillStyle = '#D9A74A';
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.21, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B3340';
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#EEF5FC';
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.06, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = '#EEF5FC';
        ctx.font = `700 ${Math.round(w * 0.095)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARENA', cx, cy + rad * 0.60, w * 0.56);
    }, { size: 512, clipCircle: true, transparent: true, alphaTest: 0.35, roughness: 0.36, metalness: 0.42 });

    const matBackDecal = makeCanvasDecal('mat_coin_back_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.47;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.06, cx, cy, rad);
        grad.addColorStop(0, '#8E9BB0');
        grad.addColorStop(0.7, '#5E6A7D');
        grad.addColorStop(1, '#3D4654');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#DCE6F2';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.89, 0, Math.PI * 2);
        ctx.stroke();

        // Colosseum three-arch silhouette
        ctx.fillStyle = '#E8F0FA';
        const baseY = cy + rad * 0.28;
        const archW = rad * 0.96;
        const archH = rad * 0.52;
        ctx.fillRect(cx - archW * 0.5, baseY - archH, archW, archH);
        ctx.fillStyle = '#3D4654';
        for (const ox of [-0.30, 0, 0.30]) {
            ctx.beginPath();
            ctx.arc(cx + ox * rad, baseY - archH * 0.42, rad * 0.10, Math.PI, 0);
            ctx.lineTo(cx + ox * rad + rad * 0.10, baseY);
            ctx.lineTo(cx + ox * rad - rad * 0.10, baseY);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D9A74A';
        ctx.fillRect(cx - archW * 0.54, baseY, archW * 1.08, h * 0.042);

        ctx.fillStyle = '#EEF5FC';
        ctx.font = `700 ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx, cy - rad * 0.48, w * 0.30);
    }, { size: 512, clipCircle: true, transparent: true, alphaTest: 0.35, roughness: 0.38, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_silver) matByName.mat_coin_silver.color.set(p.silver);
        if (matByName.mat_coin_recess) matByName.mat_coin_recess.color.set(p.recess);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(g);
            setDayEmissive(matByName.mat_core_gem, g, 0.32);
            setNightEmissive(matByName.mat_core_gem, g, 1.45);
        }
        if (matByName.mat_orbit_ring) {
            matByName.mat_orbit_ring.color.set(p.trim);
            setDayEmissive(matByName.mat_orbit_ring, g, 0.12);
            setNightEmissive(matByName.mat_orbit_ring, g, 0.85);
        }
    });

    // Primary: Recessed inner minted field disc (upright facing +Z/-Z)
    const fHalf = L.fieldT * 0.5;
    const fieldGeo = makeLatheProfile([
        [0, -fHalf], [L.rField + 0.008 * S, -fHalf],
        [L.rField + 0.008 * S, fHalf], [0, fHalf]
    ], 28);
    const fieldMesh = markNamedPart(makeMesh('coin_inner_field_disc', fieldGeo, matRecess));
    fieldMesh.rotation.x = Math.PI * 0.5;
    fieldMesh.position.set(0, L.coinCenterY, 0);
    animGroup.add(fieldMesh);
    fieldGeo.dispose();

    // Primary: Raised chamfered outer silver coin bezel (watertight annular profile)
    const tHalf = L.coinT * 0.5;
    const bev = Math.min(0.008 * S, tHalf * 0.36);
    const rBezelIn = L.rField - 0.004 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBezelIn, -tHalf + bev * 0.5],
        [rBezelIn + bev * 0.7, -tHalf],
        [L.rCoin - bev, -tHalf],
        [L.rCoin, -tHalf + bev],
        [L.rCoin, tHalf - bev],
        [L.rCoin - bev, tHalf],
        [rBezelIn + bev * 0.7, tHalf],
        [rBezelIn, tHalf - bev * 0.5],
        [rBezelIn, -tHalf + bev * 0.5]
    ], 28));
    const bezelMesh = markNamedPart(makeMesh('coin_outer_bezel', bezelGeo, matSilver));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.coinCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    // Unobstructed circular minted decals on both +Z (front) and -Z (back) faces
    const decalDia = L.rField * 1.76;
    mountSurfaceDecal('coin_front_crest_decal', fieldMesh, matFrontDecal, [decalDia, decalDia], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });
    mountSurfaceDecal('coin_back_seal_decal', fieldMesh, matBackDecal, [decalDia, decalDia], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
    });

    // Secondary: 8 chunky milled perimeter lugs around the rim
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, L.coinT * 0.76, 0.004 * S, 1, 2.3));
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25 + Math.PI * 0.125;
        const lug = makeMesh(`coin_edge_lug_${i + 1}`, lugGeo, matSilver);
        lug.position.set(Math.cos(ang) * (L.rCoin - 0.002 * S), L.coinCenterY + Math.sin(ang) * (L.rCoin - 0.002 * S), 0);
        lug.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Secondary: Sculpted front brass laurel arcs & back bezel reinforcement arcs
    const rBezelMid = (L.rField + L.rCoin) * 0.5;
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const frontPts = [];
        const backPts = [];
        for (let k = 0; k <= 6; k++) {
            const a = -0.36 * Math.PI + (k / 6) * 0.72 * Math.PI;
            const px = sgn * Math.cos(a) * rBezelMid;
            const py = L.coinCenterY + Math.sin(a) * rBezelMid;
            frontPts.push([px, py, tHalf + 0.003 * S]);
            backPts.push([px, py, -tHalf - 0.003 * S]);
        }
        const fArcGeo = makeTaperedTube(frontPts, [0.005 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`coin_laurel_${side}`, fArcGeo, matTrim)));
        fArcGeo.dispose();

        const bArcGeo = makeTaperedTube(backPts, [0.005 * S, 0.008 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`coin_back_arc_${side}`, bArcGeo, matTrim));
        bArcGeo.dispose();
    }

    // Tertiary: 4 cardinal bezel studs on front & back rim
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const [idx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const sx = Math.cos(ang) * rBezelMid;
        const sy = L.coinCenterY + Math.sin(ang) * rBezelMid;
        const studF = makeMesh(`coin_rim_stud_${idx + 1}`, studGeo, matTrim);
        studF.position.set(sx, sy, tHalf + 0.002 * S);
        studF.scale.set(1, 1, 0.65);
        animGroup.add(studF);
    }
    studGeo.dispose();

    // Bottom 6-o'clock matte collector's cloth/leather clasp (guarantees matte PBR contrast in all presets)
    const claspGeo = makeRoundedBox(0.068 * S, 0.024 * S, L.coinT + 0.014 * S, 0.006 * S, 1, 2.4);
    const claspMesh = markNamedPart(makeMesh('coin_base_grip_bar', claspGeo, matCloth));
    claspMesh.position.set(0, L.coinCenterY - L.rCoin + 0.010 * S, 0);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    // Top 12-o'clock Arena Champion Crown & core_pivot Energy Core Gem
    const crownMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, L.coinT * 0.88, 0.008 * S, 1, 2.3, 0.82));
    const crownMount = markNamedPart(makeMesh('coin_crown_mount', crownMountGeo, matTrim));
    crownMount.position.set(0, L.coinCenterY + L.rCoin + 0.008 * S, 0);
    animGroup.add(crownMount);
    crownMountGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const finGeo = makeTaperedTube([
            [sgn * 0.024 * S, L.coinCenterY + L.rCoin + 0.002 * S, 0],
            [sgn * 0.056 * S, L.coinCenterY + L.rCoin + 0.016 * S, 0],
            [sgn * 0.074 * S, L.coinCenterY + L.rCoin + 0.034 * S, 0]
        ], [0.011 * S, 0.009 * S, 0.004 * S], 8, 6, { profile: 'ribbon', aspect: 0.7 });
        animGroup.add(makeMesh(`coin_crown_finial_${side}`, finGeo, matTrim));
        finGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core', axes: ['y'], limitsDeg: { y: [-180, 180] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
    const gemMesh = markNamedPart(makeMesh('coin_core_gem', gemGeo, matGem, false));
    gemMesh.scale.set(0.88, 1.24, 0.88);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Structure Knob 1: Carved Travertine Arena Plinth Cradle
    if (hasArenaPlinth) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.42],
            [L.rPlinth * 0.82, L.plinthH * 0.56], [L.rPlinth * 0.78, L.plinthH], [0, L.plinthH]
        ], 8));
        animGroup.add(markNamedPart(makeMesh('arena_plinth_base', plinthGeo, matStone)));
        plinthGeo.dispose();

        const cushGeo = makeRoundedBox(0.165 * S, 0.016 * S, L.coinT + 0.036 * S, 0.006 * S, 1, 2.4);
        const cushMesh = makeMesh('arena_plinth_cushion', cushGeo, matCloth);
        cushMesh.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(cushMesh);
        cushGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, L.coinT + 0.022 * S, 0.006 * S, 1, 2.2));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const clampMesh = makeMesh(`arena_plinth_clamp_${side}`, clampGeo, matTrim);
            clampMesh.position.set(sgn * 0.072 * S, L.plinthH + 0.014 * S, 0);
            clampMesh.rotation.z = -sgn * 0.24;
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();
    }

    // Structure Knob 2: Orbiting Champion Halo Ring (ring_1_pivot)
    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.22, 0, 0.14] });
        const ringPts = [];
        const ringSegs = 24;
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const ringGeo = makeTaperedTube(ringPts, L.rRingTube, 28, 6, { closed: true, profile: 'd_trim' });
        const ringMesh = markNamedPart(makeMesh('orbit_ring_band', ringGeo, matOrbit, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`orbit_ring_pip_${i + 1}`, pipGeo, matGem, false);
            pip.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            pip.userData.allowFloat = true;
            ringOffset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coinCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_arena_coin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}