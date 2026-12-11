// Asset: coin_stack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'coin_stack',
    name: 'Royal Coin Stack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coin', 'gold', 'treasure', 'stack', 'currency', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalTier: { type: 'select', group: 'style', default: 'gold', options: ['copper', 'silver', 'gold', 'platinum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeight: { type: 'number', group: 'proportion', default: 8, min: 4, max: 12, step: 1 },
        hasTreasureBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Hoard', values: { metalTier: 'gold', accentColor: '', stackHeight: 8, hasTreasureBase: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Copper Pouch Stack', values: { metalTier: 'copper', accentColor: '', stackHeight: 4, hasTreasureBase: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Platinum Treasury', values: { metalTier: 'platinum', accentColor: '', stackHeight: 12, hasTreasureBase: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Arcane Mint Glow', values: { metalTier: 'gold', accentColor: '#00E5FF', stackHeight: 9, hasTreasureBase: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Silver Pillars', values: { metalTier: 'silver', accentColor: '#C93B4B', stackHeight: 7, hasTreasureBase: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['treasure_pouch', 'golden_elixir_flask', 'ruby_gem_cluster', 'silver_bullion_bar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalTier = pick(options.metalTier, ['copper', 'silver', 'gold', 'platinum'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeight = clampInt(options.stackHeight, 4, 12, 8);
    const hasTreasureBase = options.hasTreasureBase !== undefined ? Boolean(options.hasTreasureBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalTier, accentColor, stackHeight, hasTreasureBase, nightMode, scale: S });

    const rarityMap = { copper: 'common', silver: 'rare', gold: 'epic', platinum: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: rarityMap[metalTier] || 'epic'
    });

    const PALETTES = {
        copper: { coin: '#C87643', rim: '#8C4B26', velvet: '#3B6E52', gem: '#FF9E2C', seal: '#8A3B2A' },
        silver: { coin: '#C2CDD9', rim: '#7E8A98', velvet: '#2B4C7E', gem: '#00E5FF', seal: '#A62C3C' },
        gold: { coin: '#E5B84B', rim: '#B58328', velvet: '#8C2334', gem: '#FF3B6B', seal: '#B8293D' },
        platinum: { coin: '#DDE6F0', rim: '#9AA8B8', velvet: '#4A2B7A', gem: '#00E5FF', seal: '#6B2FA0' }
    };
    const pal = PALETTES[metalTier] || PALETTES.gold;
    const gemHex = resolveHex(accentColor, pal.gem);
    const velvetHex = resolveHex(accentColor, pal.velvet);

    const nPrimary = stackHeight;
    const nSecondary = Math.max(3, Math.round(stackHeight * 0.62));
    const nTertiary = Math.max(2, Math.round(stackHeight * 0.38));

    const L = strictLayout({
        S,
        rCoin: 0.064 * S,
        rSmallCoin: 0.045 * S,
        coinH: 0.022 * S,
        coinStep: 0.0205 * S,
        trayW: 0.44 * S,
        trayD: 0.40 * S,
        trayH: 0.036 * S,
        trayBorder: 0.022 * S,
        trayRecess: 0.014 * S,
        baseTopY: hasTreasureBase ? 0.026 * S : 0,
        p1X: -0.058 * S,
        p1Z: -0.010 * S,
        p2X: 0.092 * S,
        p2Z: 0.064 * S,
        p3X: 0.080 * S,
        p3Z: -0.082 * S,
        scatterX: -0.132 * S,
        scatterZ: -0.106 * S,
        gemX: 0.006 * S,
        gemZ: 0.118 * S,
        rGemBezel: 0.028 * S,
        rGem: 0.018 * S,
        rRivet: 0.0065 * S,
        nPrimary,
        nSecondary,
        nTertiary
    });

    const matCoin = makeMat('mat_coin_primary', 'primary_surface', {
        color: pal.coin, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matRim = makeMat('mat_coin_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', {
        color: velvetHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSeal = makeMat('mat_wax_seal', 'organic_skin', {
        color: pal.seal, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matBand = makeMat('mat_mint_band', 'cloth_accent', {
        color: '#EFE4CC', roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGem = makeMat('mat_gem_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_coin_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(92, 60, 14, 0.75)';
        ctx.lineWidth = w * 0.036;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([w * 0.03, w * 0.022]);
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(110, 74, 18, 0.85)';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy + r * 0.22);
        ctx.lineTo(cx - r * 0.42, cy - r * 0.16);
        ctx.lineTo(cx - r * 0.16, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.16, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.42, cy - r * 0.16);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(cx - r * 0.36, cy + r * 0.26, r * 0.72, r * 0.10);
        ctx.fillStyle = 'rgba(255, 246, 214, 0.85)';
        ctx.font = `bold ${Math.round(w * 0.11)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL', cx, cy + r * 0.54, w * 0.62);
    }, { size: 512, roughness: 0.32, metalness: 0.45, clipCircle: true });

    const decalPlaque = makeCanvasDecal('decal_mint_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2514';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B84B';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        ctx.fillStyle = '#FFF2C8';
        ctx.font = `bold ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL MINT', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 512, height: 128, roughness: 0.35, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalTier] || PALETTES.gold;
        const gHex = rHex(applied.accentColor, p.gem);
        const vHex = rHex(applied.accentColor, p.velvet);
        if (matByName.mat_coin_primary) matByName.mat_coin_primary.color.set(p.coin);
        if (matByName.mat_coin_rim) matByName.mat_coin_rim.color.set(p.rim);
        if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(vHex);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_gem_core) {
            matByName.mat_gem_core.color.set(gHex);
            setDayEmissive(matByName.mat_gem_core, gHex, 0.25);
            setNightEmissive(matByName.mat_gem_core, gHex, 1.55);
        }
    });

    const buildCoinGeo = (rOuter, hVal, segs) => bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rOuter * 0.88, 0],
        [rOuter * 0.98, hVal * 0.16],
        [rOuter, hVal * 0.34],
        [rOuter, hVal * 0.66],
        [rOuter * 0.98, hVal * 0.84],
        [rOuter * 0.88, hVal],
        [rOuter * 0.78, hVal * 0.90],
        [0, hVal * 0.90]
    ], segs));

    const coinGeo = buildCoinGeo(L.rCoin, L.coinH, 16);
    const smallCoinGeo = buildCoinGeo(L.rSmallCoin, L.coinH * 0.88, 14);

    if (hasTreasureBase) {
        const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' }
        ));
        const trayMesh = markNamedPart(makeMesh('treasure_tray_frame', trayGeo, matWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const innerW = L.trayW - L.trayBorder * 2 - 0.004 * S;
        const innerD = L.trayD - L.trayBorder * 2 - 0.004 * S;
        const linerGeo = makeRoundedBox(innerW, 0.012 * S, innerD, 0.004 * S, 1, 2.3);
        const linerMesh = markNamedPart(makeMesh('treasure_velvet_liner', linerGeo, matVelvet));
        linerMesh.position.set(0, L.baseTopY - 0.004 * S, 0);
        animGroup.add(linerMesh);
        linerGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.004 * S, 0.036 * S, 0.005 * S, 1, 2.4));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const corners = [
            [-1, -1], [1, -1], [-1, 1], [1, 1]
        ];
        for (let i = 0; i < corners.length; i++) {
            const [sx, sz] = corners[i];
            const cx = sx * (L.trayW * 0.5 - 0.014 * S);
            const cz = sz * (L.trayD * 0.5 - 0.014 * S);
            const clasp = makeMesh(`tray_corner_clasp_${i + 1}`, claspGeo, matRim);
            clasp.position.set(cx, L.trayH * 0.5, cz);
            animGroup.add(clasp);

            const rivet = makeMesh(`tray_corner_rivet_${i + 1}`, rivetGeo, matCoin);
            rivet.position.set(cx, L.trayH + 0.003 * S, cz);
            animGroup.add(rivet);
        }
        claspGeo.dispose();
        rivetGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('tray_mint_plaque', plaqueGeo, matRim));
        plaqueMesh.position.set(0, L.trayH * 0.5, L.trayD * 0.5 + 0.003 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('tray_plaque_decal', plaqueMesh, decalPlaque, [0.104 * S, 0.020 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const placeStack = (prefix, count, baseX, baseZ, isHero) => {
        let topMesh = null;
        let lastX = baseX;
        let lastZ = baseZ;
        for (let i = 0; i < count; i++) {
            const jx = (rand() - 0.5) * 0.011 * S * (i === 0 ? 0.25 : 1.0);
            const jz = (rand() - 0.5) * 0.011 * S * (i === 0 ? 0.25 : 1.0);
            const y = L.baseTopY + i * L.coinStep - (i === 0 && hasTreasureBase ? 0.002 * S : 0);
            const mesh = makeMesh(`${prefix}_coin_${i + 1}`, coinGeo, i % 3 === 1 ? matRim : matCoin);
            mesh.position.set(baseX + jx, y, baseZ + jz);
            mesh.rotation.y = rand() * Math.PI * 2;
            animGroup.add(i === count - 1 ? markNamedPart(mesh) : mesh);
            topMesh = mesh;
            lastX = baseX + jx;
            lastZ = baseZ + jz;
        }
        if (isHero && topMesh) {
            mountSurfaceDecal(`${prefix}_top_crest`, topMesh, decalCrest, [L.rCoin * 1.48, L.rCoin * 1.48], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
            });
        }
        return { topMesh, topY: L.baseTopY + count * L.coinStep, topX: lastX, topZ: lastZ };
    };

    const primaryRes = placeStack('primary_stack', L.nPrimary, L.p1X, L.p1Z, true);
    const secondaryRes = placeStack('secondary_stack', L.nSecondary, L.p2X, L.p2Z, true);
    placeStack('tertiary_stack', L.nTertiary, L.p3X, L.p3Z, false);

    const bandH = Math.min(0.044 * S, L.nPrimary * L.coinStep * 0.45);
    const bandY = L.baseTopY + L.coinStep * 0.9;
    const bandGeo = makeLatheProfile([
        [L.rCoin * 1.01, bandY],
        [L.rCoin * 1.11, bandY + bandH * 0.12],
        [L.rCoin * 1.11, bandY + bandH * 0.88],
        [L.rCoin * 1.01, bandY + bandH]
    ], 18);
    const bandMesh = markNamedPart(makeMesh('primary_mint_band', bandGeo, matBand));
    bandMesh.position.set(L.p1X, 0, L.p1Z);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.018 * S, 0.012 * S], [0, 0.011 * S]
    ], 14));
    const sealMesh = markNamedPart(makeMesh('primary_wax_seal', sealGeo, matSeal));
    sealMesh.position.set(L.p1X - L.rCoin * 1.08, bandY + bandH * 0.5, L.p1Z + 0.016 * S);
    sealMesh.rotation.z = Math.PI * 0.5;
    animGroup.add(sealMesh);
    sealGeo.dispose();

    const leanTilt = -0.92;
    const leanCoin = markNamedPart(makeMesh('leaning_hero_coin', coinGeo, matCoin));
    leanCoin.position.set(
        L.p1X + 0.006 * S,
        L.baseTopY + L.rCoin * Math.sin(Math.abs(leanTilt)) - 0.006 * S,
        L.p1Z + L.rCoin + 0.024 * S
    );
    leanCoin.rotation.set(leanTilt, 0.18, 0.04);
    animGroup.add(leanCoin);

    const scatterCoin1 = markNamedPart(makeMesh('scatter_coin_1', smallCoinGeo, matCoin));
    scatterCoin1.position.set(L.scatterX, L.baseTopY - (hasTreasureBase ? 0.002 * S : 0), L.scatterZ);
    scatterCoin1.rotation.y = 0.65;
    animGroup.add(scatterCoin1);

    const scatterCoin2 = makeMesh('scatter_coin_2', smallCoinGeo, matRim);
    scatterCoin2.position.set(L.scatterX + 0.020 * S, L.baseTopY + L.coinH * 0.78, L.scatterZ + 0.014 * S);
    scatterCoin2.rotation.set(0.14, 1.45, -0.10);
    animGroup.add(scatterCoin2);

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGemBezel, 0], [L.rGemBezel * 1.06, 0.012 * S],
        [L.rGemBezel * 0.86, 0.020 * S], [L.rGem * 0.75, 0.014 * S], [0, 0.010 * S]
    ], 8));
    const bezelMesh = markNamedPart(makeMesh('signet_gem_bezel', bezelGeo, matRim));
    bezelMesh.position.set(L.gemX, L.baseTopY - (hasTreasureBase ? 0.002 * S : 0), L.gemZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.gemX, L.baseTopY + 0.022 * S, L.gemZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    gemGeo.scale(1.0, 0.78, 1.0);
    const gemMesh = markNamedPart(makeMesh('signet_gem_core', gemGeo, matGem, false));
    corePivot.add(gemMesh);
    gemGeo.dispose();

    coinGeo.dispose();
    smallCoinGeo.dispose();

    const centerY = Math.max(primaryRes.topY, secondaryRes.topY) * 0.5;
    addSocket('pickup_center', animGroup, [0, centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coin_stack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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