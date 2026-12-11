// Asset: oak_tavern_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Style: vinyl_chibi / cozy_artisan_wood
// Ergonomic oak tavern chair with turned splayed legs, forged iron joinery, guild crest medallion, optional armrests & quilted cushion.

export const meta = {
    id: 'oak_tavern_chair',
    name: 'Oak Tavern Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'tavern_furniture', 'surface_placement'],
    sceneTags: ['chair', 'tavern', 'oak', 'medieval', 'furniture', 'wood', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'smoked_walnut', 'honey_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Oak Tavern Chair', values: { colorway: 'aged_oak', accentColor: '', seatWidth: 0.48, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Pine Side Chair', values: { colorway: 'honey_pine', accentColor: '', seatWidth: 0.42, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Innkeeper Armchair', values: { colorway: 'smoked_walnut', accentColor: '', seatWidth: 0.56, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Hearthside Night Chair', values: { colorway: 'aged_oak', accentColor: '#FF9E2C', seatWidth: 0.50, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Cushioned Chair', values: { colorway: 'smoked_walnut', accentColor: '#E07A38', seatWidth: 0.46, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['oak_tavern_table', 'tavern_ale_barrel', 'iron_wall_sconce', 'wooden_bar_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'smoked_walnut', 'honey_pine'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aged_oak: { oak: '#9C6B3F', darkOak: '#6E4726', iron: '#3A414A', brass: '#D4A24C', cushion: '#9E3538', glow: '#FF9E2C' },
        smoked_walnut: { oak: '#6B482B', darkOak: '#482F1B', iron: '#2E343E', brass: '#C89B42', cushion: '#345E46', glow: '#FFAE42' },
        honey_pine: { oak: '#C49558', darkOak: '#8B6232', iron: '#454C56', brass: '#D9AE56', cushion: '#3B5C8C', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.35;
    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.46 * S,
        seatTopY: 0.45 * S,
        seatThick: 0.048 * S,
        apronH: 0.064 * S,
        apronThick: 0.032 * S,
        legTopX: seatWidth * 0.5 * S - 0.056 * S,
        legBotX: seatWidth * 0.5 * S - 0.032 * S,
        legTopZ: 0.46 * 0.5 * S - 0.058 * S,
        legBotZ: 0.46 * 0.5 * S - 0.030 * S,
        rLegBot: 0.020 * S,
        rLegTop: 0.028 * S,
        stretcherYFront: 0.145 * S,
        stretcherYSide: 0.185 * S,
        backH: 0.52 * S,
        backTiltZ: -0.055 * S,
        stileThick: 0.046 * S,
        crestH: 0.125 * S,
        cushionH: 0.046 * S,
        armY: 0.665 * S,
        rBoss: 0.048 * S,
        rRivet: 0.0085 * S,
        rFinial: 0.030 * S
    });

    const seatBotY = L.seatTopY - L.seatThick;
    const apronY = seatBotY - L.apronH * 0.5 + 0.010 * S;
    const backTopY = L.seatTopY + L.backH;
    const crestCenterY = backTopY - L.crestH * 0.5 - 0.02 * S;
    const backBaseZ = -L.seatD * 0.5 + 0.038 * S;
    const backTopZ = backBaseZ + L.backTiltZ;

    const matOak = makeMat('mat_chair_oak', 'wood_natural', {
        color: pal.oak,
        roughness: 0.74,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matDarkOak = makeMat('mat_chair_oak_dark', 'secondary_trim', {
        color: pal.darkOak,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chair_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#E8C472';
        ctx.fillRect(cx - w * 0.13, cy - h * 0.14, w * 0.22, h * 0.28);
        ctx.strokeStyle = '#E8C472';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx + w * 0.10, cy, w * 0.085, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - w * 0.06, cy - h * 0.16, w * 0.065, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.03, cy - h * 0.18, w * 0.075, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.12)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('OAK', cx, cy + h * 0.30, w * 0.56);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.45,
        metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_oak) matByName.mat_chair_oak.color.set(p.oak);
        if (matByName.mat_chair_oak_dark) matByName.mat_chair_oak_dark.color.set(p.darkOak);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.18);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    const baseGroup = makeGroup('chair_base_group');
    const backGroup = makeGroup('chair_back_group');
    animGroup.add(baseGroup, backGroup);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    // 1. Splayed Turned Oak Legs & Forged Iron Ferrules
    const legTopY = seatBotY + 0.018 * S;
    const legSpanX = L.legBotX - L.legTopX;
    const legSpanZ = L.legBotZ - L.legTopZ;
    const legLen = Math.hypot(legTopY, legSpanX, legSpanZ);

    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.06, 0.045 * S],
        [L.rLegBot * 1.18, legLen * 0.34],
        [L.rLegBot * 1.38, legLen * 0.42],
        [L.rLegBot * 1.16, legLen * 0.50],
        [L.rLegTop * 0.94, legLen * 0.78],
        [L.rLegTop * 1.12, legLen * 0.85],
        [L.rLegTop, legLen],
        [0, legLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.10, 0],
        [L.rLegBot * 1.16, 0.048 * S],
        [L.rLegBot * 1.02, 0.052 * S],
        [0, 0.052 * S]
    ], 12);

    const evalLegPosAtY = (sx, sz, yVal) => {
        const t = yVal / legTopY;
        return [
            sx * (L.legBotX + (L.legTopX - L.legBotX) * t),
            yVal,
            sz * (L.legBotZ + (L.legTopZ - L.legBotZ) * t)
        ];
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pBot = new THREE.Vector3(sx * L.legBotX, 0, sz * L.legBotZ);
            const pTop = new THREE.Vector3(sx * L.legTopX, legTopY, sz * L.legTopZ);
            const dir = pTop.clone().sub(pBot).normalize();
            const q = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

            const legMesh = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matOak));
            legMesh.position.copy(pBot);
            legMesh.quaternion.copy(q);

            const ferMesh = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matIron);
            ferMesh.position.copy(pBot);
            ferMesh.quaternion.copy(q);

            baseGroup.add(legMesh, ferMesh);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // 2. Stepped Box-Stretcher Frame (vertical offset avoids any coplanar rail clipping)
    const pFLFront = evalLegPosAtY(1, 1, L.stretcherYFront);
    const pFRFront = evalLegPosAtY(-1, 1, L.stretcherYFront);
    const pBLBack = evalLegPosAtY(1, -1, L.stretcherYFront);
    const pBRBack = evalLegPosAtY(-1, -1, L.stretcherYFront);
    makeStrutBetween('chair_stretcher_front', pFLFront, pFRFront, 0.016 * S, matDarkOak, { parent: baseGroup, embed: 0.015 * S });
    makeStrutBetween('chair_stretcher_back', pBLBack, pBRBack, 0.016 * S, matDarkOak, { parent: baseGroup, embed: 0.015 * S });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pF = evalLegPosAtY(sx, 1, L.stretcherYSide);
        const pB = evalLegPosAtY(sx, -1, L.stretcherYSide);
        makeStrutBetween(`chair_stretcher_side_${tag}`, pF, pB, 0.015 * S, matDarkOak, { parent: baseGroup, embed: 0.015 * S });
    }
    const pMidL = [L.legBotX * 0.90, L.stretcherYSide, 0];
    const pMidR = [-L.legBotX * 0.90, L.stretcherYSide, 0];
    makeStrutBetween('chair_stretcher_center', pMidL, pMidR, 0.013 * S, matDarkOak, { parent: baseGroup, embed: 0.014 * S });

    // 3. Under-Seat Apron Beams & Forged Iron Corner Brackets
    const apronFrontBackW = L.legTopX * 2 + 0.02 * S;
    const apronSideD = L.legTopZ * 2 + 0.02 * S;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const apronFB = markNamedPart(makeMesh(`chair_apron_${tag}`, makeRoundedBox(apronFrontBackW, L.apronH, L.apronThick, 0.008 * S, 2, smooth), matDarkOak));
        apronFB.position.set(0, apronY, sz * L.legTopZ);
        baseGroup.add(apronFB);
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const apronSide = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(L.apronThick, L.apronH, apronSideD - 0.03 * S, 0.008 * S, 2, smooth), matDarkOak);
        apronSide.position.set(sx * L.legTopX, apronY, 0);
        baseGroup.add(apronSide);
    }

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const br = makeMesh(`chair_corner_bracket_${tag}`, bracketGeo, matIron);
            br.position.set(sx * (L.legTopX + 0.006 * S), apronY + 0.004 * S, sz * (L.legTopZ + 0.006 * S));
            baseGroup.add(br);

            const riv = makeMesh(`chair_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.legTopX + 0.034 * S), apronY + 0.004 * S, sz * (L.legTopZ + 0.012 * S));
            baseGroup.add(riv);
        }
    }
    bracketGeo.dispose();

    // 4. Heavy Planked Oak Seat & Forged Side Reinforcement Bands
    const seatMain = markNamedPart(makeMesh(
        'chair_seat_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, 3, 2.30)),
        matOak
    ));
    seatMain.position.set(0, L.seatTopY - L.seatThick * 0.5, 0);
    baseGroup.add(seatMain);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const plankSeam = makeMesh(`chair_seat_joinery_${tag}`, makeRoundedBox(0.008 * S, 0.006 * S, L.seatD - 0.04 * S, 0.002 * S, 1, 2.5), matDarkOak);
        plankSeam.position.set(sx * L.seatW * 0.18, L.seatTopY + 0.0015 * S, 0);
        baseGroup.add(plankSeam);

        const band = markNamedPart(makeMesh(`chair_seat_band_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.seatThick * 0.72, L.seatD * 0.76, 0.004 * S, 1, 2.5)), matIron));
        band.position.set(sx * (L.seatW * 0.5 + 0.003 * S), L.seatTopY - L.seatThick * 0.5, 0);
        baseGroup.add(band);

        for (const zFrac of [-0.26, 0, 0.26]) {
            const stud = makeMesh(`chair_seat_stud_${tag}_${zFrac < 0 ? 'b' : zFrac > 0 ? 'f' : 'm'}`, rivetGeo, matBrass);
            stud.position.set(sx * (L.seatW * 0.5 + 0.010 * S), L.seatTopY - L.seatThick * 0.5, zFrac * L.seatD);
            baseGroup.add(stud);
        }
    }

    // 5. Rear Stiles, Turned Finials, Arched Crest Rail & Backrest Splats
    const stileX = L.seatW * 0.5 - 0.052 * S;
    const stilePts = (sx) => [
        [sx * stileX, seatBotY + 0.008 * S, backBaseZ + 0.006 * S],
        [sx * stileX, L.seatTopY + L.backH * 0.45, backBaseZ + L.backTiltZ * 0.42],
        [sx * stileX, backTopY, backTopZ]
    ];
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rFinial * 0.85, 0],
        [L.rFinial * 0.65, 0.014 * S],
        [L.rFinial * 1.05, 0.036 * S],
        [L.rFinial * 0.85, 0.058 * S],
        [L.rFinial * 0.22, 0.074 * S],
        [0, 0.076 * S]
    ], 12);
    const finialRingGeo = makeLatheProfile([
        [0, 0],
        [L.rFinial * 0.96, 0],
        [L.rFinial * 0.96, 0.012 * S],
        [0, 0.012 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stileGeo = makeTaperedTube(stilePts(sx), [0.025 * S, 0.024 * S, 0.022 * S], 10, 8, { profile: 'rect', squareness: 0.72, capEnds: true });
        const stileMesh = markNamedPart(makeMesh(`chair_back_stile_${tag}`, stileGeo, matOak));
        backGroup.add(stileMesh);

        const finial = markNamedPart(makeMesh(`chair_back_finial_${tag}`, finialGeo, matDarkOak));
        finial.position.set(sx * stileX, backTopY - 0.006 * S, backTopZ);
        const fRing = makeMesh(`chair_finial_ring_${tag}`, finialRingGeo, matBrass);
        fRing.position.set(sx * stileX, backTopY - 0.008 * S, backTopZ);
        backGroup.add(finial, fRing);
    }
    finialGeo.dispose();
    finialRingGeo.dispose();

    const backSlopePitch = Math.atan2(L.backTiltZ, L.backH);
    const crestW = stileX * 2 + 0.04 * S;
    const crestPts2D = [
        [-crestW * 0.5, -L.crestH * 0.42],
        [crestW * 0.5, -L.crestH * 0.42],
        [crestW * 0.48, L.crestH * 0.34],
        [crestW * 0.22, L.crestH * 0.52],
        [0, L.crestH * 0.58],
        [-crestW * 0.22, L.crestH * 0.52],
        [-crestW * 0.48, L.crestH * 0.34]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts2D, 0.036 * S, 0.009 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const crestMesh = markNamedPart(makeMesh('chair_crest_rail', crestGeo, matOak));
    const crestZ = backBaseZ + L.backTiltZ * ((crestCenterY - L.seatTopY) / L.backH);
    crestMesh.position.set(0, crestCenterY, crestZ);
    crestMesh.rotation.x = backSlopePitch;
    backGroup.add(crestMesh);

    const lumbarY = L.seatTopY + 0.14 * S;
    const lumbarZ = backBaseZ + L.backTiltZ * ((lumbarY - L.seatTopY) / L.backH);
    const lumbarRail = markNamedPart(makeMesh('chair_lumbar_rail', makeRoundedBox(stileX * 2 - 0.01 * S, 0.056 * S, 0.030 * S, 0.008 * S, 2, smooth), matDarkOak));
    lumbarRail.position.set(0, lumbarY, lumbarZ);
    lumbarRail.rotation.x = backSlopePitch;
    backGroup.add(lumbarRail);

    const splatH = crestCenterY - lumbarY;
    const splatMidY = (crestCenterY + lumbarY) * 0.5;
    const splatMidZ = backBaseZ + L.backTiltZ * ((splatMidY - L.seatTopY) / L.backH);
    for (const [idx, xFrac] of [-0.46, 0, 0.46].entries()) {
        const isCenter = idx === 1;
        const splatW = isCenter ? 0.088 * S : 0.052 * S;
        const splatMesh = makeMesh(
            `chair_back_splat_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(splatW, splatH + 0.02 * S, 0.022 * S, 0.006 * S, 2, smooth)),
            isCenter ? matOak : matDarkOak
        );
        splatMesh.position.set(xFrac * stileX, splatMidY, splatMidZ);
        splatMesh.rotation.set(backSlopePitch, 0, (rand() - 0.5) * 0.025);
        backGroup.add(splatMesh);
    }

    // 6. Front Guild Crest Medallion (Canvas Decal + Hearth Gem) & Rear Forged Brace Plate (Back 3/4 Detail)
    const bossGeo = makeLatheProfile([
        [0, 0],
        [L.rBoss, 0],
        [L.rBoss * 0.96, 0.012 * S],
        [L.rBoss * 0.84, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    const crestBoss = markNamedPart(makeMesh('chair_crest_medallion', bossGeo, matBrass));
    crestBoss.rotation.x = Math.PI * 0.5 + backSlopePitch;
    crestBoss.position.set(0, crestCenterY + 0.006 * S, crestZ + 0.016 * S);
    backGroup.add(crestBoss);
    bossGeo.dispose();

    const plaqueDisc = makeMesh('chair_crest_plaque_face', makeRoundedBox(L.rBoss * 1.56, L.rBoss * 1.56, 0.008 * S, 0.003 * S, 1, 2.5), matIron);
    plaqueDisc.position.set(0, crestCenterY + 0.006 * S, crestZ + 0.032 * S);
    plaqueDisc.rotation.x = backSlopePitch;
    backGroup.add(plaqueDisc);
    mountSurfaceDecal('chair_crest_emblem_decal', plaqueDisc, matCrestDecal, [L.rBoss * 1.48, L.rBoss * 1.48], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const hearthGem = markNamedPart(makeMesh('chair_hearth_gem', new THREE.OctahedronGeometry(0.015 * S, 1), matGlow, false));
    hearthGem.position.set(0, crestCenterY + L.crestH * 0.42, crestZ + 0.020 * S);
    hearthGem.scale.set(1.0, 1.0, 0.65);
    backGroup.add(hearthGem);

    const rearBrace = markNamedPart(makeMesh(
        'chair_rear_iron_brace',
        makeRecessedPanel(stileX * 1.65, 0.072 * S, 0.016 * S, 0.014 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' }),
        matIron
    ));
    rearBrace.position.set(0, crestCenterY, crestZ - 0.022 * S);
    rearBrace.rotation.x = backSlopePitch;
    backGroup.add(rearBrace);

    for (const sx of [-1, 1]) {
        const rearRiv = makeMesh(`chair_rear_brace_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rearRiv.position.set(sx * (stileX * 0.68), crestCenterY, crestZ - 0.032 * S);
        backGroup.add(rearRiv);
    }

    // 7. Optional Sculpted Armrests (Structure Knob 1)
    if (hasArmrests) {
        const rArmPost = 0.019 * S;
        const armPostH = L.armY - L.seatTopY + 0.012 * S;
        const armPostGeo = makeLatheProfile([
            [0, 0],
            [rArmPost * 1.20, 0],
            [rArmPost * 0.95, armPostH * 0.22],
            [rArmPost * 1.18, armPostH * 0.52],
            [rArmPost * 0.92, armPostH * 0.80],
            [rArmPost * 1.12, armPostH],
            [0, armPostH]
        ], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const armX = sx * (L.seatW * 0.5 - 0.032 * S);
            const frontPostZ = L.seatD * 0.5 - 0.072 * S;
            const backArmZ = backBaseZ + L.backTiltZ * ((L.armY - L.seatTopY) / L.backH);

            const armPost = markNamedPart(makeMesh(`chair_arm_post_${tag}`, armPostGeo, matDarkOak));
            armPost.position.set(armX, L.seatTopY - 0.010 * S, frontPostZ);
            baseGroup.add(armPost);

            const armPts = [
                [sx * stileX, L.armY, backArmZ],
                [armX, L.armY + 0.008 * S, 0.02 * S],
                [armX, L.armY, frontPostZ + 0.035 * S]
            ];
            const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.025 * S, 0.024 * S], 10, 8, {
                profile: 'rect',
                aspect: 0.62,
                squareness: 0.78,
                normalHint: [0, 1, 0],
                capEnds: true
            });
            const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, armGeo, matOak));
            baseGroup.add(armRail);

            const armStrap = makeMesh(`chair_arm_strap_${tag}`, makeRoundedBox(0.056 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.5), matIron);
            armStrap.position.set(armX, L.armY + 0.016 * S, frontPostZ);
            baseGroup.add(armStrap);

            const armRiv = makeMesh(`chair_arm_rivet_${tag}`, rivetGeo, matBrass);
            armRiv.position.set(armX, L.armY + 0.023 * S, frontPostZ);
            baseGroup.add(armRiv);
        }
        armPostGeo.dispose();
    }

    // 8. Optional Plump Quilted Tavern Cushion (Structure Knob 2)
    if (hasCushion) {
        const cushW = L.seatW - 0.068 * S;
        const cushD = L.seatD - 0.076 * S;
        const cushionMain = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cushW, L.cushionH, cushD, 0.022 * S, 3, 2.2),
            matCushion
        ));
        cushionMain.position.set(0, L.seatTopY + L.cushionH * 0.44, 0.012 * S);
        baseGroup.add(cushionMain);

        const weltMesh = makeMesh('chair_cushion_welt', makeRoundedBox(cushW + 0.008 * S, 0.009 * S, cushD + 0.008 * S, 0.004 * S, 2, 2.5), matDarkOak);
        weltMesh.position.set(0, L.seatTopY + L.cushionH * 0.44, 0.012 * S);
        baseGroup.add(weltMesh);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const tieGeo = makeTaperedTube([
                [sx * (cushW * 0.44), L.seatTopY + L.cushionH * 0.42, -cushD * 0.44 + 0.012 * S],
                [sx * stileX, L.seatTopY + L.cushionH * 0.48, backBaseZ - 0.020 * S]
            ], 0.007 * S, 6, 6, { profile: 'strap', capEnds: true });
            const tieMesh = makeMesh(`chair_cushion_tie_${tag}`, tieGeo, matDarkOak);
            baseGroup.add(tieMesh);
        }

        const tuftBtn = makeMesh('chair_cushion_tuft_center', rivetGeo, matBrass);
        tuftBtn.position.set(0, L.seatTopY + L.cushionH * 0.88, 0.012 * S);
        baseGroup.add(tuftBtn);
    }

    rivetGeo.dispose();

    // 9. Sockets & Analytical Colliders
    const seatSurfaceY = L.seatTopY + (hasCushion ? L.cushionH * 0.84 : 0);
    addSocket('seat_point', animGroup, [0, seatSurfaceY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('back_hang', animGroup, [0, crestCenterY, crestZ - 0.04 * S], [0, Math.PI, 0], {
        accepts: ['cape_gear', 'prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backGroup, { name: 'col_chair_back', type: 'box', parentNode: animGroup, layer: 'prop' });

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