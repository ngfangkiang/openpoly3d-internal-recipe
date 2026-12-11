// Asset: silver_bar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Trapezoidal cast 999.9 fine silver bullion bar(s) with hallmark assay stamp, forged brass straps, wax seal & optional velvet display tray.

export const meta = {
    id: 'silver_bar',
    name: 'Silver Bullion Bar',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_bullion', 'treasure_hoard'],
    sceneTags: ['silver', 'bullion', 'ingot', 'treasure', 'loot', 'pickup', 'currency', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'mint_silver', options: ['mint_silver', 'sterling_antique', 'mithril_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        stackCount: { type: 'select', group: 'structure', default: '3', options: ['1', '3', '6'] },
        hasVelvetTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vault Trio Stack', values: { finish: 'mint_silver', accentColor: '', barThickness: 1.0, stackCount: '3', hasVelvetTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Assay Ingot', values: { finish: 'sterling_antique', accentColor: '', barThickness: 0.88, stackCount: '1', hasVelvetTray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Six-Bar Hoard', values: { finish: 'mint_silver', accentColor: '', barThickness: 1.15, stackCount: '6', hasVelvetTray: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Mithril Vault Glow', values: { finish: 'mithril_arcane', accentColor: '#00E5FF', barThickness: 1.08, stackCount: '3', hasVelvetTray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Bullion Pyramid', values: { finish: 'sterling_antique', accentColor: '#C93B4B', barThickness: 1.20, stackCount: '3', hasVelvetTray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gold_bullion_stack', 'stylized_treasure_chest', 'merchant_coin_pouch', 'royal_assay_scale'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['mint_silver', 'sterling_antique', 'mithril_arcane'], 'mint_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barThickness = clamp(options.barThickness, 0.85, 1.25, 1.0);
    const stackCount = pick(String(options.stackCount ?? '3'), ['1', '3', '6'], '3');
    const hasVelvetTray = options.hasVelvetTray !== undefined ? Boolean(options.hasVelvetTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, barThickness, stackCount, hasVelvetTray, nightMode, scale: S });

    const rarityMap = { sterling_antique: 'rare', mint_silver: 'epic', mithril_arcane: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'epic'
    });

    const PALETTES = {
        mint_silver: { silver: '#D8E1EB', stamp: '#B9C5D3', hardware: '#D4A24C', velvet: '#7A2438', wood: '#6E4726', wax: '#C93B4B', glow: '#7EE8FA' },
        sterling_antique: { silver: '#BCC6D1', stamp: '#98A4B3', hardware: '#B58942', velvet: '#2E4A3F', wood: '#5A3A22', wax: '#9E2A3B', glow: '#FF9E2C' },
        mithril_arcane: { silver: '#DCEEFF', stamp: '#A9C8E8', hardware: '#E2BA68', velvet: '#273A6B', wood: '#3E3A4D', wax: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.mint_silver;
    const accentHex = resolveHex(accentColor, pal.glow);
    const waxHex = resolveHex(accentColor, pal.wax);

    const baseRowCount = stackCount === '6' ? 3 : (stackCount === '3' ? 2 : 1);
    const topTier = baseRowCount - 1;
    const barW = 0.34 * S;
    const barH = 0.092 * S * barThickness;
    const barD = 0.168 * S;
    const barBevel = 0.014 * S;
    const pitchZ = barD + 0.014 * S;
    const trayBorder = 0.028 * S;
    const trayH = 0.044 * S;
    const trayRecess = 0.018 * S;
    const footH = 0.016 * S;
    const trayW = barW + 0.072 * S + trayBorder * 2;
    const trayD = baseRowCount * barD + (baseRowCount - 1) * 0.014 * S + 0.068 * S + trayBorder * 2;
    const trayBottomY = footH - 0.004 * S;
    const trayTopY = trayBottomY + trayH;
    const velvetThick = 0.010 * S;
    const velvetTopY = trayTopY - trayRecess + velvetThick;
    const baseBarY = hasVelvetTray ? (velvetTopY - 0.003 * S) : 0;
    const tierStepY = barH - 0.003 * S;
    const heroBaseY = baseBarY + topTier * tierStepY;
    const heroYCenter = heroBaseY + barH * 0.5;
    const heroTopY = heroBaseY + barH;

    const L = strictLayout({
        S, baseRowCount, topTier, barW, barH, barD, barBevel, pitchZ,
        trayBorder, trayH, trayRecess, footH, trayW, trayD, trayBottomY, trayTopY,
        velvetThick, velvetTopY, baseBarY, tierStepY, heroBaseY, heroYCenter, heroTopY,
        barTaper: 0.78,
        plateW: barW * 0.48,
        plateH: 0.010 * S,
        plateD: barD * 0.54,
        bandX: barW * 0.31,
        bandW: 0.026 * S,
        rSeal: 0.024 * S,
        rRivet: 0.0065 * S,
        rFoot: 0.018 * S,
        rGem: 0.019 * S
    });

    const matSilver = makeMat('mat_silver_bullion', 'primary_surface', {
        color: pal.silver, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStamp = makeMat('mat_silver_stamp', 'secondary_trim', {
        color: pal.stamp, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        weathering: 'subtle'
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', {
        color: waxHex, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matGem = makeMat('mat_assay_gem', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.16,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalHallmark = makeCanvasDecal('decal_silver_hallmark', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4B5563';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.25, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#E2E8F0';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Ag', w * 0.5, h * 0.255, 50);

        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('999.9', w * 0.5, h * 0.50, w - 90);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FINE SILVER', w * 0.5, h * 0.67, w - 90);
        ctx.fillStyle = '#475569';
        ctx.font = '600 20px monospace';
        ctx.fillText('1000g · AG-0479', w * 0.5, h * 0.83, w - 90);
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.30, nightUseAccent: true
    });

    const decalWax = makeCanvasDecal('decal_wax_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 74px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', w * 0.5, h * 0.47, w * 0.60);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MINT', w * 0.5, h * 0.74, w * 0.65);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08, clipCircle: true });

    const decalPlaque = makeCanvasDecal('decal_tray_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2814';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2B1B0D';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL MINT · 999.9 AG', w * 0.5, h * 0.52, w - 40);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.mint_silver;
        const gHex = rHex(applied.accentColor, p.glow);
        const wHex = rHex(applied.accentColor, p.wax);
        if (matByName.mat_silver_bullion) matByName.mat_silver_bullion.color.set(p.silver);
        if (matByName.mat_silver_stamp) matByName.mat_silver_stamp.color.set(p.stamp);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(wHex);
        if (matByName.mat_assay_gem) {
            matByName.mat_assay_gem.color.set(gHex);
            setDayEmissive(matByName.mat_assay_gem, gHex, 0.25);
            setNightEmissive(matByName.mat_assay_gem, gHex, 1.35);
        }
        if (matByName.decal_silver_hallmark) {
            setDayEmissive(matByName.decal_silver_hallmark, '#000000', 0.0);
            setNightEmissive(matByName.decal_silver_hallmark, gHex, 0.30);
        }
    });

    // ---- 1. Optional Recessed Hardwood & Velvet Assay Tray ----
    if (hasVelvetTray) {
        const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' }
        ));
        const trayMesh = makeMesh('assay_tray_frame', trayGeo, matWood);
        trayMesh.position.set(0, L.trayBottomY + L.trayH * 0.5, 0);
        animGroup.add(markNamedPart(trayMesh));
        trayGeo.dispose();

        const velvetGeo = makeRoundedBox(
            L.trayW - L.trayBorder * 2 - 0.006 * S, L.velvetThick, L.trayD - L.trayBorder * 2 - 0.006 * S,
            0.004 * S, { segments: 1, smoothness: 2.2 }
        );
        const velvetMesh = makeMesh('assay_tray_velvet', velvetGeo, matVelvet);
        velvetMesh.position.set(0, L.trayTopY - L.trayRecess + L.velvetThick * 0.5, 0);
        animGroup.add(markNamedPart(velvetMesh));
        velvetGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot * 0.86, 0], [L.rFoot, L.footH * 0.45],
            [L.rFoot * 0.78, L.footH], [0, L.footH]
        ], 12));
        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.006 * S, { segments: 1, smoothness: 2.3 }));
        const fx = L.trayW * 0.5 - 0.032 * S;
        const fz = L.trayD * 0.5 - 0.032 * S;
        const cx = L.trayW * 0.5 - 0.012 * S;
        const cz = L.trayD * 0.5 - 0.012 * S;
        const corners = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
        for (let i = 0; i < corners.length; i++) {
            const [sx, sz] = corners[i];
            const foot = makeMesh(`assay_tray_foot_${i + 1}`, footGeo, matHardware);
            foot.position.set(sx * fx, 0, sz * fz);
            animGroup.add(foot);

            const bracket = makeMesh(`assay_tray_corner_${i + 1}`, cornerGeo, matHardware);
            bracket.position.set(sx * cx, L.trayBottomY + L.trayH * 0.5, sz * cz);
            animGroup.add(bracket);
        }
        footGeo.dispose();
        cornerGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.010 * S, 0.003 * S, { segments: 1, smoothness: 2.3 }));
        const plaqueMesh = makeMesh('assay_tray_plaque', plaqueGeo, matHardware);
        plaqueMesh.position.set(0, L.trayBottomY + L.trayH * 0.5, L.trayD * 0.5 + 0.003 * S);
        animGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();

        mountSurfaceDecal('assay_tray_plaque_decal', plaqueMesh, decalPlaque, [0.124 * S, 0.021 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 2. Bullion Ingot Stack (Primary Massing) ----
    const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, L.barBevel, {
        segments: 2, smoothness: 2.35, taper: L.barTaper, taperAnchor: 'bottom'
    }));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.0035 * S, {
        segments: 1, smoothness: 2.3, taper: 0.90, taperAnchor: 'bottom'
    }));
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.barH * 0.36, L.barD * 0.42, 0.004 * S, {
        segments: 1, smoothness: 2.3
    }));

    let heroPlateMesh = null;
    let barIdx = 0;

    for (let tier = 0; tier <= L.topTier; tier++) {
        const countInTier = L.baseRowCount - tier;
        const tierBaseY = L.baseBarY + tier * L.tierStepY;
        const yCenter = tierBaseY + L.barH * 0.5;
        const topY = tierBaseY + L.barH;
        const isHeroTier = tier === L.topTier;

        for (let k = 0; k < countInTier; k++) {
            barIdx++;
            const zPos = (k - (countInTier - 1) * 0.5) * L.pitchZ;
            const yawJitter = isHeroTier ? 0 : (rand() - 0.5) * 0.045;
            const xJitter = isHeroTier ? 0 : (rand() - 0.5) * 0.008 * S;

            const barName = isHeroTier ? 'silver_bar_hero' : `silver_bar_tier${tier + 1}_${k + 1}`;
            const barMesh = makeMesh(barName, ingotGeo, matSilver);
            barMesh.position.set(xJitter, yCenter, zPos);
            barMesh.rotation.y = yawJitter;
            animGroup.add(isHeroTier ? markNamedPart(barMesh) : barMesh);

            const plateName = isHeroTier ? 'silver_bar_assay_plate' : `silver_bar_plate_${barIdx}`;
            const pMesh = makeMesh(plateName, plateGeo, matStamp);
            pMesh.position.set(xJitter, topY + 0.001 * S, zPos);
            pMesh.rotation.y = yawJitter;
            animGroup.add(isHeroTier ? markNamedPart(pMesh) : pMesh);
            if (isHeroTier) heroPlateMesh = pMesh;

            for (const sgn of [-1, 1]) {
                const tag = sgn < 0 ? 'l' : 'r';
                const lug = makeMesh(`silver_bar_${barIdx}_lug_${tag}`, lugGeo, matStamp);
                const lugDist = L.barW * 0.455;
                lug.position.set(xJitter + Math.cos(yawJitter) * sgn * lugDist, yCenter, zPos - Math.sin(yawJitter) * sgn * lugDist);
                lug.rotation.y = yawJitter;
                animGroup.add(lug);
            }
        }
    }
    ingotGeo.dispose();
    plateGeo.dispose();
    lugGeo.dispose();

    // Mount top hallmark stamp decal cleanly onto hero assay plate
    if (heroPlateMesh) {
        mountSurfaceDecal('silver_bar_hallmark_decal', heroPlateMesh, decalHallmark, [L.plateW * 0.88, L.plateD * 0.84], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 3. Forged Brass Strapping Bands, Front/Back Clasps & Rivets ----
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bandW, L.barH + 0.010 * S, L.barD + 0.010 * S, 0.004 * S,
        { segments: 1, smoothness: 2.3, taper: L.barTaper, taperAnchor: 'bottom' }
    ));
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.barH * 0.46, 0.014 * S, 0.004 * S, {
        segments: 1, smoothness: 2.3
    }));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const midHalfD = L.barD * 0.5 * (1 + L.barTaper) * 0.5;
    const slopeRad = Math.atan2((1 - L.barTaper) * L.barD * 0.5, L.barH);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const bx = sgn * L.bandX;

        const band = makeMesh(`silver_bar_band_${tag}`, bandGeo, matHardware);
        band.position.set(bx, L.heroYCenter, 0);
        animGroup.add(markNamedPart(band));

        // Front (+Z) buckle clasp + rivet
        const fClasp = makeMesh(`silver_bar_buckle_${tag}`, claspGeo, matHardware);
        fClasp.position.set(bx, L.heroYCenter, midHalfD + 0.005 * S);
        fClasp.rotation.x = -slopeRad;
        animGroup.add(fClasp);

        const fRivet = makeMesh(`silver_bar_rivet_front_${tag}`, rivetGeo, matStamp);
        fRivet.position.set(bx, L.heroYCenter, midHalfD + 0.012 * S);
        animGroup.add(fRivet);

        // Rear (-Z) latch clasp + rivet (back-3/4 silhouette detail)
        const bClasp = makeMesh(`silver_bar_back_clasp_${tag}`, claspGeo, matHardware);
        bClasp.position.set(bx, L.heroYCenter, -(midHalfD + 0.005 * S));
        bClasp.rotation.x = slopeRad;
        animGroup.add(bClasp);

        const bRivet = makeMesh(`silver_bar_rivet_back_${tag}`, rivetGeo, matStamp);
        bRivet.position.set(bx, L.heroYCenter, -(midHalfD + 0.012 * S));
        animGroup.add(bRivet);
    }
    bandGeo.dispose();
    claspGeo.dispose();
    rivetGeo.dispose();

    // ---- 4. Royal Wax Assay Seal & Silk Ribbon Tails (Top-Right Shoulder Asymmetry) ----
    const sealY = L.heroTopY + 0.004 * S;
    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal * 1.06, 0], [L.rSeal * 1.12, 0.004 * S],
        [L.rSeal * 0.96, 0.011 * S], [0, 0.011 * S]
    ], 14));
    const sealMesh = makeMesh('silver_bar_wax_seal', sealGeo, matWax);
    sealMesh.position.set(L.bandX, sealY, 0);
    animGroup.add(markNamedPart(sealMesh));
    sealGeo.dispose();

    mountSurfaceDecal('silver_bar_wax_decal', sealMesh, decalWax, [L.rSeal * 1.64, L.rSeal * 1.64], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const ribbonGeo = makeRoundedBox(0.016 * S, 0.004 * S, 0.044 * S, 0.0015 * S, { segments: 1, smoothness: 2.2 });
    const ribL = makeMesh('silver_bar_seal_ribbon_l', ribbonGeo, matVelvet);
    ribL.position.set(L.bandX - 0.009 * S, sealY + 0.002 * S, 0.032 * S);
    ribL.rotation.y = -0.22;
    animGroup.add(ribL);

    const ribR = makeMesh('silver_bar_seal_ribbon_r', ribbonGeo, matVelvet);
    ribR.position.set(L.bandX + 0.010 * S, sealY + 0.002 * S, 0.030 * S);
    ribR.rotation.y = 0.28;
    animGroup.add(ribR);
    ribbonGeo.dispose();

    // ---- 5. Front Purity Verification Gem Core (`core_pivot`) ----
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGem * 1.28, 0], [L.rGem * 1.18, 0.010 * S],
        [L.rGem * 0.90, 0.012 * S], [0, 0.006 * S]
    ], 8));
    const bezelMesh = makeMesh('silver_bar_gem_bezel', bezelGeo, matHardware);
    bezelMesh.position.set(0, L.heroYCenter, midHalfD + 0.001 * S);
    bezelMesh.rotation.x = Math.PI * 0.5 - slopeRad;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.heroYCenter + 0.002 * S, midHalfD + 0.011 * S], {
        role: 'energy_core',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.88, 0));
    const gemMesh = makeMesh('silver_bar_core_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.0, 1.0, 0.62);
    corePivot.add(markNamedPart(gemMesh));
    gemGeo.dispose();

    // ---- 6. Standard Socket & Analytical Collider ----
    addSocket('pickup_center', animGroup, [0, L.heroYCenter, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_silver_bar_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}