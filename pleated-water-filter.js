// Asset: pleated_water_filter | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Commercial Web3D showcase of a radial pleated sediment water filter cartridge with molded end caps, steel bands, optional clear housing, and display plinth.
export const meta = {
    id: 'pleated_water_filter',
    name: 'Pleated Water Filter Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display'],
    sceneTags: ['water', 'filter', 'pleated', 'cartridge', 'product', 'clinical', 'ecommerce'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aqua_clinical', options: ['aqua_clinical', 'industrial_slate', 'artisan_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pleatCount: { type: 'number', group: 'proportion', default: 24, min: 16, max: 32, step: 4 },
        hasHousing: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aqua Clinical Showcase', values: { colorway: 'aqua_clinical', accentColor: '', pleatCount: 24, hasHousing: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Exposed Compact Cartridge', values: { colorway: 'industrial_slate', accentColor: '', pleatCount: 16, hasHousing: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High-Capacity Filter Tower', values: { colorway: 'aqua_clinical', accentColor: '', pleatCount: 32, hasHousing: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Purity Telemetry', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', pleatCount: 28, hasHousing: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Cartridge on Plinth', values: { colorway: 'artisan_brass', accentColor: '#FF9E2C', pleatCount: 20, hasHousing: false, hasPedestal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['smart_water_purifier_pitcher', 'inline_carbon_filter_module', 'brass_pressure_regulator_valve', 'under_sink_ro_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aqua_clinical', 'industrial_slate', 'artisan_brass'], 'aqua_clinical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pleatCount = clampInt(options.pleatCount, 16, 32, 24);
    const hasHousing = options.hasHousing !== undefined ? Boolean(options.hasHousing) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pleatCount, hasHousing, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        aqua_clinical: { media: '#F2F7FA', cap: '#2F6FD6', rubber: '#262C34', metal: '#B8C4D0', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF' },
        industrial_slate: { media: '#E6ECEF', cap: '#3A414A', rubber: '#1F242B', metal: '#9AA8B6', brass: '#C8923E', glass: '#9AC6DC', glow: '#3FB950' },
        artisan_brass: { media: '#F5EFE2', cap: '#2E5B4E', rubber: '#2B2420', metal: '#B8C0C8', brass: '#D4A24C', glass: '#A8DCE8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.aqua_clinical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pleatCount,
        plinthW: 0.60 * S,
        plinthH: hasPedestal ? 0.14 * S : 0,
        plinthD: 0.56 * S,
        capH: 0.088 * S,
        mediaH: 0.68 * S,
        rCap: 0.195 * S,
        rPleatOuter: 0.184 * S,
        rPleatInner: 0.128 * S,
        rBore: 0.072 * S,
        rCore: 0.068 * S,
        rHousing: 0.228 * S,
        rHousingIn: 0.214 * S
    });

    const baseY = L.plinthH;
    const mediaBotY = baseY + L.capH - 0.018 * S;
    const mediaCenterY = mediaBotY + L.mediaH * 0.5;
    const topCapBotY = mediaBotY + L.mediaH - 0.018 * S;
    const topCapTopY = topCapBotY + L.capH;

    const matMedia = makeMat('mat_filter_media', 'cloth_accent', {
        color: pal.media, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
    });
    const matCap = makeMat('mat_filter_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.40, metalness: 0.05, hdrClearcoat: 0.45
    });
    const matRubber = makeMat('mat_filter_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_filter_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_filter_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_filter_housing', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_filter_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aqua_clinical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_filter_media) matByName.mat_filter_media.color.set(p.media);
        if (matByName.mat_filter_cap) matByName.mat_filter_cap.color.set(p.cap);
        if (matByName.mat_filter_rubber) matByName.mat_filter_rubber.color.set(p.rubber);
        if (matByName.mat_filter_steel) matByName.mat_filter_steel.color.set(p.metal);
        if (matByName.mat_filter_brass) matByName.mat_filter_brass.color.set(p.brass);
        if (matByName.mat_filter_housing) matByName.mat_filter_housing.color.set(p.glass);
        if (matByName.mat_filter_glow) {
            matByName.mat_filter_glow.color.set(g);
            setDayEmissive(matByName.mat_filter_glow, g, 0.30);
            setNightEmissive(matByName.mat_filter_glow, g, 1.45);
        }
    });

    // Optional Showcase Plinth & Telemetry Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('filter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness), matRubber));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`filter_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const ledRing = markNamedPart(makeMesh('filter_plinth_status_ring', new THREE.TorusGeometry(L.rCap + 0.032 * S, 0.008 * S, 8, 32), matGlow, false));
        ledRing.rotation.x = Math.PI * 0.5;
        ledRing.position.set(0, L.plinthH + 0.002 * S, 0);
        animGroup.add(ledRing);

        const plaqueHousing = markNamedPart(makeMesh('filter_plaque_bezel', makeRoundedBox(0.30 * S, 0.086 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_filter_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('5 MICRON PLEATED', 34, 68, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('FLOW 18 L/MIN  ·  NSF-42', 34, 118, w - 68);
        }, { width: 512, height: 152, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('filter_plaque_face', plaqueHousing, matPlaque, [0.255 * S, 0.062 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPort = makeMesh('filter_plinth_rear_bay', makeRecessedPanel(0.24 * S, 0.072 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S), matSteel);
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearPort);
    }

    // Molded Bottom & Top Elastomer End Caps (Watertight Lathe Profiles)
    const botCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.92, 0],
        [L.rCap, 0.014 * S],
        [L.rCap, L.capH - 0.014 * S],
        [L.rCap * 0.95, L.capH],
        [L.rBore, L.capH],
        [L.rBore, 0.022 * S],
        [0, 0.022 * S]
    ], 28);
    const botCap = markNamedPart(makeMesh('filter_endcap_bot', botCapGeo, matCap));
    botCap.position.set(0, baseY - (hasPedestal ? 0.006 * S : 0), 0);
    animGroup.add(botCap);

    const topCapGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.95, 0],
        [L.rCap, 0.014 * S],
        [L.rCap, L.capH - 0.014 * S],
        [L.rCap * 0.92, L.capH],
        [L.rBore + 0.014 * S, L.capH],
        [L.rBore, L.capH - 0.012 * S],
        [L.rBore, 0.020 * S],
        [0, 0.020 * S]
    ], 28);
    const topCap = markNamedPart(makeMesh('filter_endcap_top', topCapGeo, matCap));
    topCap.position.set(0, topCapBotY, 0);
    animGroup.add(topCap);

    // Silicone O-Ring Gaskets
    const gasketGeo = new THREE.TorusGeometry(L.rBore + 0.026 * S, 0.011 * S, 10, 28);
    const gasketTop = markNamedPart(makeMesh('filter_gasket_top', gasketGeo, matRubber));
    gasketTop.rotation.x = Math.PI * 0.5;
    gasketTop.position.set(0, topCapTopY + 0.006 * S, 0);
    const gasketBot = markNamedPart(makeMesh('filter_gasket_bot', gasketGeo, matRubber));
    gasketBot.rotation.x = Math.PI * 0.5;
    gasketBot.position.set(0, baseY + 0.008 * S, 0);
    animGroup.add(gasketTop, gasketBot);
    gasketGeo.dispose();

    // Top Flow-Port Union Collar & Radial Intake Spokes (Top-Down Detail)
    const portCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rBore + 0.034 * S, 0],
        [L.rBore + 0.036 * S, 0.024 * S],
        [L.rBore + 0.022 * S, 0.034 * S],
        [L.rBore * 0.96, 0.034 * S],
        [L.rBore * 0.96, 0.006 * S],
        [0, 0.006 * S]
    ], 24);
    const portCollar = markNamedPart(makeMesh('filter_port_collar_top', portCollarGeo, matSteel));
    portCollar.position.set(0, topCapTopY - 0.004 * S, 0);
    animGroup.add(portCollar);

    const spokeGeo = makeRoundedBox(L.rBore * 1.88, 0.014 * S, 0.014 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const spoke = makeMesh(`filter_intake_spoke_${i}`, spokeGeo, matSteel);
        spoke.position.set(0, topCapTopY + 0.012 * S, 0);
        spoke.rotation.y = (i * Math.PI) / 3;
        animGroup.add(spoke);
    }
    spokeGeo.dispose();

    // Molded Grip Lugs Around Both End Caps (Chunky 1.5x Hardware)
    const lugGeo = makeRoundedBox(0.034 * S, L.capH * 0.72, 0.022 * S, 0.007 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const lx = Math.cos(ang) * (L.rCap - 0.004 * S);
        const lz = Math.sin(ang) * (L.rCap - 0.004 * S);
        const lugTop = makeMesh(`filter_cap_lug_top_${i}`, lugGeo, matCap);
        lugTop.position.set(lx, topCapBotY + L.capH * 0.5, lz);
        lugTop.rotation.y = -ang + Math.PI * 0.5;
        const lugBot = makeMesh(`filter_cap_lug_bot_${i}`, lugGeo, matCap);
        lugBot.position.set(lx, baseY + L.capH * 0.5, lz);
        lugBot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(lugTop, lugBot);
    }
    lugGeo.dispose();

    // Radial Accordion Pleated Filter Media Body
    const pleatPts = [];
    const totalPts = L.pleatCount * 2;
    for (let i = 0; i < totalPts; i++) {
        const a = (i / totalPts) * Math.PI * 2;
        const rad = i % 2 === 0 ? L.rPleatOuter : L.rPleatInner;
        pleatPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const pleatGeo = makeBeveledExtrude(pleatPts, L.mediaH, 0.005 * S, {
        axis: 'y', cornerRadius: 0.0028 * S, cornerSegments: 1, bevelSegments: 2, smoothBevel: true
    });
    const pleatedBody = markNamedPart(makeMesh('filter_pleated_media', pleatGeo, matMedia));
    pleatedBody.position.set(0, mediaCenterY, 0);
    animGroup.add(pleatedBody);

    // Internal Center Core Column & Animated Flow Impeller (core_pivot)
    const coreTubeGeo = makeLatheProfile([
        [0, 0],
        [L.rCore, 0],
        [L.rCore, L.mediaH * 0.96],
        [0, L.mediaH * 0.96]
    ], 16);
    const coreTube = markNamedPart(makeMesh('filter_center_core', coreTubeGeo, matSteel));
    coreTube.position.set(0, mediaBotY + 0.01 * S, 0);
    animGroup.add(coreTube);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, topCapTopY - 0.022 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    const coreHub = makeMesh('filter_core_hub', new THREE.OctahedronGeometry(0.026 * S, 1), matGlow, false);
    corePivot.add(coreHub);
    const bladeGeo = makeRoundedBox(0.048 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.2);
    for (let i = 0; i < 3; i++) {
        const blade = makeMesh(`filter_core_vane_${i}`, bladeGeo, matGlow, false);
        const ang = (i * Math.PI * 2) / 3;
        blade.position.set(Math.cos(ang) * 0.028 * S, 0, Math.sin(ang) * 0.028 * S);
        blade.rotation.set(0.35, -ang, 0);
        corePivot.add(blade);
    }
    bladeGeo.dispose();

    // Brushed Stainless Retaining Bands & Front/Rear Clasp Buckles (Back-3/4 Detail)
    const bandGeo = new THREE.TorusGeometry(L.rPleatOuter + 0.005 * S, 0.009 * S, 8, 36);
    const claspGeo = makeRoundedBox(0.046 * S, 0.026 * S, 0.022 * S, 0.006 * S, 2, 2.4);
    const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [idx, yFrac] of [0.28, 0.72].entries()) {
        const by = mediaBotY + L.mediaH * yFrac;
        const band = markNamedPart(makeMesh(`filter_support_band_${idx}`, bandGeo, matSteel));
        band.rotation.x = Math.PI * 0.5;
        band.position.set(0, by, 0);
        animGroup.add(band);

        for (const sz of [1, -1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const clasp = makeMesh(`filter_band_clasp_${idx}_${sideTag}`, claspGeo, matBrass);
            clasp.position.set(0, by, sz * (L.rPleatOuter + 0.010 * S));
            animGroup.add(clasp);

            for (const sx of [-1, 1]) {
                const rivet = makeMesh(`filter_clasp_rivet_${idx}_${sideTag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
                rivet.position.set(sx * 0.014 * S, by, sz * (L.rPleatOuter + 0.020 * S));
                animGroup.add(rivet);
            }
        }
    }
    bandGeo.dispose();
    claspGeo.dispose();
    rivetGeo.dispose();

    // Front Flow-Direction Badge & Rear Spec Plate on Top End Cap
    const capBadgeFront = markNamedPart(makeMesh('filter_cap_badge_front', makeRoundedBox(0.115 * S, 0.052 * S, 0.020 * S, 0.006 * S, 2, 2.4), matSteel));
    capBadgeFront.position.set(0, topCapBotY + L.capH * 0.5, L.rCap + 0.002 * S);
    animGroup.add(capBadgeFront);

    const matFlowBadge = makeCanvasDecal('mat_filter_flow_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182230';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('FLOW ▲', 28, 66, w - 56);
    }, { width: 256, height: 108, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });
    mountSurfaceDecal('filter_flow_badge_face', capBadgeFront, matFlowBadge, [0.094 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const capBadgeRear = makeMesh('filter_cap_badge_rear', makeRoundedBox(0.095 * S, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
    capBadgeRear.position.set(0, topCapBotY + L.capH * 0.5, -(L.rCap + 0.002 * S));
    animGroup.add(capBadgeRear);

    // Optional Transparent Acrylic Filter Housing & Stainless Tie-Rods
    let overallTopY = topCapTopY + 0.034 * S;
    if (hasHousing) {
        const housingH = L.mediaH + L.capH * 1.10;
        const housingGeo = new THREE.CylinderGeometry(L.rHousing, L.rHousing, housingH, 32, 1, true);
        const housingShell = markNamedPart(makeMesh('filter_acrylic_housing', housingGeo, matGlass, false));
        housingShell.position.set(0, mediaCenterY, 0);
        animGroup.add(housingShell);

        const ringGeo = new THREE.TorusGeometry(L.rHousing, 0.016 * S, 10, 32);
        const ringBot = markNamedPart(makeMesh('filter_housing_ring_bot', ringGeo, matSteel));
        ringBot.rotation.x = Math.PI * 0.5;
        ringBot.position.set(0, mediaCenterY - housingH * 0.5 + 0.008 * S, 0);
        const ringTop = markNamedPart(makeMesh('filter_housing_ring_top', ringGeo, matSteel));
        ringTop.rotation.x = Math.PI * 0.5;
        ringTop.position.set(0, mediaCenterY + housingH * 0.5 - 0.008 * S, 0);
        animGroup.add(ringBot, ringTop);
        ringGeo.dispose();

        const yBotRod = mediaCenterY - housingH * 0.5 + 0.008 * S;
        const yTopRod = mediaCenterY + housingH * 0.5 - 0.008 * S;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const rx = Math.cos(ang) * (L.rHousing + 0.008 * S);
            const rz = Math.sin(ang) * (L.rHousing + 0.008 * S);
            makeStrutBetween(`filter_tie_rod_${i}`, [rx, yBotRod, rz], [rx, yTopRod, rz], 0.009 * S, matSteel, {
                embed: 0.008 * S, radialSeg: 8, parent: animGroup
            });
        }

        const bleedValveGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.022 * S, 0.016 * S],
            [0.015 * S, 0.022 * S],
            [0.015 * S, 0.036 * S],
            [0.024 * S, 0.042 * S],
            [0.024 * S, 0.052 * S],
            [0, 0.052 * S]
        ], 14);
        const bleedValve = markNamedPart(makeMesh('filter_bleed_valve', bleedValveGeo, matBrass));
        bleedValve.position.set(L.rCap * 0.62, topCapTopY - 0.008 * S, 0);
        animGroup.add(bleedValve);
        overallTopY = Math.max(overallTopY, topCapTopY + 0.050 * S);
    }

    // Orbiting Purity Telemetry Ring (ring_1_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, mediaCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const orbitR = hasHousing ? L.rHousing + 0.068 * S : L.rCap + 0.062 * S;
    const orbitArc = makeMesh('filter_purity_orbit_ring', new THREE.TorusGeometry(orbitR, 0.007 * S, 8, 36), matGlow, false);
    orbitArc.rotation.set(0.32, 0, -0.22);
    ringPivot.add(orbitArc);

    addSocket('label_anchor', animGroup, [0, overallTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_pleated_filter_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}