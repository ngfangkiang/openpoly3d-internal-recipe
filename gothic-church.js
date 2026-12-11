// Asset: gothic_church | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Miniature Gothic Church with Rose Window, Apse, Flying Buttresses & Asymmetric Bell Tower
// Zero-dependency modular recipe compiled via OpenPoly3D scripts/pack.mjs

export const meta = {
    id: 'gothic_church',
    name: 'Gothic Church',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'church', 'gothic', 'chapel', 'cathedral', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ashlar_slate', options: ['ashlar_slate', 'obsidian_crimson', 'moonstone_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        naveWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasFlyingButtresses: { type: 'boolean', group: 'structure', default: true },
        hasBellTowerWing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ashlar Slate Parish', values: { colorway: 'ashlar_slate', accentColor: '', naveWidth: 4.4, hasFlyingButtresses: true, hasBellTowerWing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stone Wayside Chapel', values: { colorway: 'ashlar_slate', accentColor: '', naveWidth: 3.8, hasFlyingButtresses: false, hasBellTowerWing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Cathedral', values: { colorway: 'obsidian_crimson', accentColor: '', naveWidth: 5.0, hasFlyingButtresses: true, hasBellTowerWing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Vesper Church', values: { colorway: 'moonstone_indigo', accentColor: '#FF9E2C', naveWidth: 4.7, hasFlyingButtresses: true, hasBellTowerWing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Buttressed Abbey Hall', values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', naveWidth: 4.1, hasFlyingButtresses: true, hasBellTowerWing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_wrought_iron_gate', 'victorian_street_lantern', 'gothic_stone_gargoyle', 'medieval_graveyard_mausoleum'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ashlar_slate', 'obsidian_crimson', 'moonstone_indigo'], 'ashlar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const naveWidth = clamp(options.naveWidth, 3.8, 5.0, 4.4);
    const hasFlyingButtresses = options.hasFlyingButtresses !== undefined ? Boolean(options.hasFlyingButtresses) : true;
    const hasBellTowerWing = options.hasBellTowerWing !== undefined ? Boolean(options.hasBellTowerWing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, naveWidth, hasFlyingButtresses, hasBellTowerWing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ashlar_slate: {
            stone: '#B2ACA0',
            stoneTrim: '#8A857C',
            plinth: '#6E737D',
            roof: '#384354',
            timber: '#5A3A24',
            foliage: '#3B6E47',
            roseAccent: '#D44A58',
            glow: '#FF9E2C'
        },
        obsidian_crimson: {
            stone: '#6B707B',
            stoneTrim: '#525763',
            plinth: '#424752',
            roof: '#6E2A36',
            timber: '#3E271E',
            foliage: '#2E5640',
            roseAccent: '#E04868',
            glow: '#FF8C32'
        },
        moonstone_indigo: {
            stone: '#C4CAD4',
            stoneTrim: '#8F98A8',
            plinth: '#5B6475',
            roof: '#2E3B5E',
            timber: '#524034',
            foliage: '#466B5B',
            roseAccent: '#6C5CE7',
            glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ashlar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.94;
    const L = strictLayout({
        S,
        wallTaper,
        hasFlyingButtresses,
        hasBellTowerWing,
        plinthW: (naveWidth + 2.35) * S,
        plinthH: 0.28 * S,
        plinthD: 7.4 * S,
        naveW: naveWidth * S,
        naveH: 3.15 * S,
        naveD: 5.1 * S,
        roofW: (naveWidth + 0.88) * S,
        roofD: 5.75 * S,
        pitchH: 2.35 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.08, roleProfile.roofSag || 0.11) * S,
        rApse: (naveWidth * 0.34) * S,
        apseH: 2.45 * S,
        apseRoofH: 1.55 * S,
        rRose: 0.62 * S,
        towerW: 1.48 * S,
        towerH: 4.85 * S,
        belfryH: 1.45 * S,
        spireH: 2.65 * S
    });

    const matStone = makeMat('mat_church_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_church_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.03, weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_church_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02
    });
    const matRoof = makeMat('mat_church_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matTimber = makeMat('mat_church_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02
    });
    const matFoliage = makeMat('mat_church_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.84, metalness: 0.02
    });
    const matIron = makeMat('mat_church_iron', 'metal_hardware', {
        color: '#323842', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_church_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_church_stained_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const roseDecalMat = makeCanvasDecal('mat_church_rose_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#FFF2C2');
        grad.addColorStop(0.45, glowHex);
        grad.addColorStop(0.78, pal.roseAccent);
        grad.addColorStop(1, '#22283A');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#242A36';
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();

        const petals = 12;
        for (let i = 0; i < petals; i++) {
            const ang = (i / petals) * Math.PI * 2;
            const px = cx + Math.cos(ang) * r * 0.76;
            const py = cy + Math.sin(ang) * r * 0.76;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.22, cy + Math.sin(ang) * r * 0.22);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.94, cy + Math.sin(ang) * r * 0.94);
            ctx2d.stroke();

            ctx2d.fillStyle = i % 2 === 0 ? '#FFE18D' : pal.roseAccent;
            ctx2d.beginPath();
            ctx2d.arc(px, py, r * 0.10, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_church_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneTrim, primaryColor: '#E0B450', accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    const clockDecalMat = makeCanvasDecal('mat_church_clock', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#F3EAD8';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B303A';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#383E4A';
        ctx2d.lineWidth = w * 0.022;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.66 : r * 0.74;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#232832';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('XII', cx, cy - r * 0.48, w * 0.24);
        ctx2d.fillText('VI', cx, cy + r * 0.50, w * 0.24);

        ctx2d.strokeStyle = '#1E222B';
        ctx2d.lineWidth = w * 0.036;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.36, cy - r * 0.28);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.026;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx - r * 0.12, cy - r * 0.56);
        ctx2d.stroke();

        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.12,
        emissive: '#FFE8B6', emissiveIntensity: nightMode ? 0.55 : 0.0,
        dayEmissive: '#FFE8B6', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FFE8B6', nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ashlar_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_church_stone) matByName.mat_church_stone.color.set(p.stone);
        if (matByName.mat_church_trim) matByName.mat_church_trim.color.set(p.stoneTrim);
        if (matByName.mat_church_plinth) matByName.mat_church_plinth.color.set(p.plinth);
        if (matByName.mat_church_roof) matByName.mat_church_roof.color.set(p.roof);
        if (matByName.mat_church_timber) matByName.mat_church_timber.color.set(p.timber);
        if (matByName.mat_church_foliage) matByName.mat_church_foliage.color.set(p.foliage);
        if (matByName.mat_church_stained_glow) {
            matByName.mat_church_stained_glow.color.set(g);
            setDayEmissive(matByName.mat_church_stained_glow, g, 0.24);
            setNightEmissive(matByName.mat_church_stained_glow, g, 1.45);
        }
        if (matByName.mat_church_rose_decal) {
            setDayEmissive(matByName.mat_church_rose_decal, g, 0.18);
            setNightEmissive(matByName.mat_church_rose_decal, g, 1.15);
        }
    });

    // ---- 1. Stepped Plinth & Entry Approach ----
    const plinth = markNamedPart(makeMesh(
        'church_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh(
        'church_plinth_cap',
        makeRoundedBox(L.plinthW - 0.14 * S, 0.08 * S, L.plinthD - 0.14 * S, 0.03 * S, 2, 2.5),
        matStoneTrim
    );
    plinthCap.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthCap);

    const wallBaseY = L.plinthH + 0.04 * S;

    const stepLower = makeMesh(
        'entry_step_lower',
        makeRoundedBox(2.15 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.5),
        matStoneTrim
    );
    stepLower.position.set(0, L.plinthH + 0.05 * S, L.naveD * 0.5 + 0.58 * S);
    const stepUpper = makeMesh(
        'entry_step_upper',
        makeRoundedBox(1.85 * S, 0.12 * S, 0.42 * S, 0.03 * S, 2, 2.5),
        matStone
    );
    stepUpper.position.set(0, L.plinthH + 0.15 * S, L.naveD * 0.5 + 0.36 * S);
    animGroup.add(stepLower, stepUpper);

    // ---- 2. Main Tapered Nave, Stone Dado & Corner Quoins ----
    const naveWalls = markNamedPart(makeMesh(
        'church_nave_walls',
        makeRoundedBox(L.naveW, L.naveH, L.naveD, 0.07 * S, 2, 2.45, L.wallTaper),
        matStone
    ));
    naveWalls.position.set(0, wallBaseY + L.naveH * 0.5, 0);
    animGroup.add(naveWalls);

    const naveDado = makeMesh(
        'church_stone_dado',
        makeRoundedBox(L.naveW + 0.12 * S, 0.56 * S, L.naveD + 0.12 * S, 0.05 * S, 2, 2.5),
        matStoneTrim
    );
    naveDado.position.set(0, wallBaseY + 0.28 * S, 0);
    animGroup.add(naveDado);

    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.naveH + 0.06 * S, 0.30 * S, 0.04 * S, 1, 2.55, 0.94));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const q = makeMesh(`nave_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneTrim);
            q.position.set(sx * (L.naveW * 0.48), wallBaseY + L.naveH * 0.5, sz * (L.naveD * 0.48));
            animGroup.add(q);
        }
    }
    quoinGeo.dispose();

    // ---- 3. Steep Flared Nave Roof (Ridge Along Z) & Front/Back Gables ----
    const roofBaseY = wallBaseY + L.naveH - 0.06 * S;
    const naveRoof = markNamedPart(makeMesh(
        'church_nave_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }),
        matRoof
    ));
    naveRoof.position.set(0, roofBaseY, 0);
    animGroup.add(naveRoof);

    const ridgeCrest = makeMesh(
        'church_ridge_crest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, L.roofD + 0.12 * S, 0.04 * S, 2, 2.5)),
        matIron
    );
    ridgeCrest.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeCrest);

    const gHalfW = L.naveW * 0.47;
    const gablePts = [[-gHalfW, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gx = -gHalfW + (k / 8) * gHalfW * 2;
        const gy = evalFlaredRoofY(gx, L.naveD * 0.47, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.03 * S;
        gablePts.push([gx, gy]);
    }
    gablePts.push([gHalfW, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S });
    const frontGable = markNamedPart(makeMesh('church_front_gable', gableGeo, matStone));
    frontGable.position.set(0, roofBaseY, L.naveD * 0.46);
    const backGable = makeMesh('church_back_gable', gableGeo, matStone);
    backGable.position.set(0, roofBaseY, -L.naveD * 0.46);
    animGroup.add(frontGable, backGable);
    gableGeo.dispose();

    // Front gable Gothic finial cross
    const roofPeakY = roofBaseY + L.pitchH + 0.14 * S;
    const crossVert = makeMesh('gable_cross_vert', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.78 * S, 0.10 * S, 0.02 * S, 1, 2.5)), matBrass);
    crossVert.position.set(0, roofPeakY + 0.34 * S, L.naveD * 0.48);
    const crossArm = makeMesh('gable_cross_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5)), matBrass);
    crossArm.position.set(0, roofPeakY + 0.48 * S, L.naveD * 0.48);
    animGroup.add(crossVert, crossArm);

    // Front corner Gothic spirelets / pinnacles
    const pinnacleShaftGeo = makeRoundedBox(0.32 * S, 0.62 * S, 0.32 * S, 0.04 * S, 1, 2.5, 0.90);
    const pinnacleSpireGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.13 * S, 0.32 * S],
        [0.03 * S, 0.72 * S],
        [0, 0.76 * S]
    ], 4);
    for (const sgn of [-1, 1]) {
        if (hasBellTowerWing && sgn > 0) continue;
        const px = sgn * (L.naveW * 0.47);
        const pz = L.naveD * 0.47;
        const pShaft = makeMesh(`front_pinnacle_base_${sgn > 0 ? 'l' : 'r'}`, pinnacleShaftGeo, matStoneTrim);
        pShaft.position.set(px, roofBaseY + 0.26 * S, pz);
        const pSpire = makeMesh(`front_pinnacle_spire_${sgn > 0 ? 'l' : 'r'}`, pinnacleSpireGeo, matRoof);
        pSpire.position.set(px, roofBaseY + 0.54 * S, pz);
        pSpire.rotation.y = Math.PI * 0.25;
        animGroup.add(pShaft, pSpire);
    }
    pinnacleShaftGeo.dispose();
    pinnacleSpireGeo.dispose();

    // ---- 4. Rear Polygonal Apse (Back-3/4 & Top-Down Silhouette Detail) ----
    const apseZ = -(L.naveD * 0.5 + L.rApse * 0.34);
    const apseBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rApse, 0],
        [L.rApse * 0.98, L.apseH * 0.22],
        [L.rApse * 0.93, L.apseH],
        [0, L.apseH]
    ], 8);
    const apseBody = markNamedPart(makeMesh('church_rear_apse', apseBodyGeo, matStone));
    apseBody.position.set(0, wallBaseY, apseZ);
    apseBody.rotation.y = Math.PI / 8;
    animGroup.add(apseBody);

    const apseRoofGeo = makeLatheProfile([
        [0, 0],
        [L.rApse * 1.12, 0],
        [L.rApse * 0.62, L.apseRoofH * 0.48],
        [0.05 * S, L.apseRoofH],
        [0, L.apseRoofH + 0.04 * S]
    ], 8);
    const apseRoof = markNamedPart(makeMesh('church_apse_roof', apseRoofGeo, matRoof));
    apseRoof.position.set(0, wallBaseY + L.apseH - 0.06 * S, apseZ);
    apseRoof.rotation.y = Math.PI / 8;
    animGroup.add(apseRoof);

    const apseFinial = makeMesh(
        'church_apse_finial',
        makeLatheProfile([[0, 0], [0.06 * S, 0], [0.09 * S, 0.12 * S], [0.03 * S, 0.34 * S], [0, 0.38 * S]], 8),
        matBrass
    );
    apseFinial.position.set(0, wallBaseY + L.apseH + L.apseRoofH - 0.06 * S, apseZ);
    animGroup.add(apseFinial);

    // ---- 5. Grand Recessed Front Gothic Portal & Double Oak Doors ----
    const portalH = 2.05 * S;
    const portalW = 1.56 * S;
    const portalD = 0.36 * S;
    const portalY = wallBaseY + portalH * 0.5;
    const portalZ = L.naveD * 0.5 + 0.08 * S;

    const portalFrame = markNamedPart(makeMesh(
        'church_front_portal',
        makeRecessedPanel(portalW, portalH, portalD, 0.16 * S, 0.22 * S, 0.028 * S),
        matStoneTrim
    ));
    portalFrame.position.set(0, portalY, portalZ);
    animGroup.add(portalFrame);

    const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.66 * S, 0.08 * S, 0.02 * S, 1, 2.5));
    const ringGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.065 * S, 0.025 * S], [0.04 * S, 0.05 * S], [0, 0.05 * S]], 8);
    for (const sgn of [-1, 1]) {
        const leaf = makeMesh(`church_door_leaf_${sgn > 0 ? 'l' : 'r'}`, doorPanelGeo, matTimber);
        leaf.position.set(sgn * 0.30 * S, wallBaseY + 0.88 * S, portalZ + 0.02 * S);
        const ring = makeMesh(`church_door_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.position.set(sgn * 0.14 * S, wallBaseY + 0.88 * S, portalZ + 0.07 * S);
        ring.rotation.x = Math.PI * 0.5;
        animGroup.add(leaf, ring);
    }
    doorPanelGeo.dispose();
    ringGeo.dispose();

    // Pointed Gothic arch pediment crowning the portal
    const hoodPts = [
        [-portalW * 0.56, 0],
        [0, 0.68 * S],
        [portalW * 0.56, 0],
        [portalW * 0.42, -0.06 * S],
        [0, 0.44 * S],
        [-portalW * 0.42, -0.06 * S]
    ];
    const portalHood = makeMesh(
        'church_portal_arch_hood',
        makeBeveledExtrude(hoodPts, 0.24 * S, 0.022 * S, { axis: 'z', cornerRadius: 0.02 * S }),
        matStoneTrim
    );
    portalHood.position.set(0, wallBaseY + portalH - 0.06 * S, portalZ + 0.06 * S);
    animGroup.add(portalHood);

    // Heraldic motif plaque above the doorway
    mountSurfaceDecal('church_portal_heraldry', portalFrame, heraldryMat, [0.44 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    // ---- 6. Iconic Stained-Glass Rose Window on Front Gable ----
    const roseY = roofBaseY + L.pitchH * 0.44;
    const roseZ = L.naveD * 0.46 + 0.12 * S;
    const roseBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rRose * 1.14, 0],
        [L.rRose * 1.14, 0.16 * S],
        [L.rRose * 0.94, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    const roseBezel = markNamedPart(makeMesh('church_rose_bezel', roseBezelGeo, matStoneTrim));
    roseBezel.position.set(0, roseY, roseZ);
    roseBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(roseBezel);

    const roseBacking = makeMesh(
        'church_rose_glass',
        makeLatheProfile([[0, 0], [L.rRose * 0.96, 0], [L.rRose * 0.96, 0.05 * S], [0, 0.05 * S]], 16),
        matGlow,
        false
    );
    roseBacking.position.set(0, roseY, roseZ + 0.14 * S);
    roseBacking.rotation.x = Math.PI * 0.5;
    animGroup.add(roseBacking);

    mountSurfaceDecal('church_rose_mandala', roseBacking, roseDecalMat, [L.rRose * 1.72, L.rRose * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 7. Side & Apse Lancet Stained-Glass Windows ----
    const winW = 0.62 * S;
    const winH = 1.48 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.16 * S, winH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(winW + 0.14 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);

    const winY = wallBaseY + 1.74 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.naveH);
    const slopeX = Math.atan2(L.naveW * 0.5 * (1 - L.wallTaper), L.naveH);
    const sideWinZs = [-1.45 * S, 0, 1.45 * S];

    let winIdx = 1;
    for (const sgn of [-1, 1]) {
        const ry = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        const wx = sgn * (L.naveW * 0.5 * taperAtWin + 0.02 * S);
        for (const wz of sideWinZs) {
            if (hasBellTowerWing && sgn > 0 && wz > 0.5 * S) continue;
            const wf = makeMesh(`lancet_frame_${winIdx}`, winFrameGeo, matStoneTrim);
            wf.position.set(wx, winY, wz);
            wf.rotation.set(0, ry, 0);
            wf.rotateX(-slopeX);

            const wg = makeMesh(`lancet_glass_${winIdx}`, winGlassGeo, matGlow, false);
            wg.position.set(wx + sgn * 0.02 * S, winY, wz);
            wg.rotation.set(0, ry, 0);
            wg.rotateX(-slopeX);

            const ws = makeMesh(`lancet_sill_${winIdx}`, winSillGeo, matStoneTrim);
            ws.position.set(wx + sgn * 0.04 * S, winY - winH * 0.5, wz);
            ws.rotation.y = ry;

            animGroup.add(wf, wg, ws);
            winIdx += 1;
        }
    }

    // Rear apse lancet windows (angled on rear-left and rear-right facets)
    for (const sgn of [-1, 1]) {
        const ang = Math.PI + sgn * (Math.PI * 0.22);
        const rSurface = L.rApse * 0.94 + 0.02 * S;
        const ax = Math.sin(ang) * rSurface;
        const az = apseZ + Math.cos(ang) * rSurface;
        const af = makeMesh(`apse_win_frame_${sgn > 0 ? 'l' : 'r'}`, winFrameGeo, matStoneTrim);
        af.position.set(ax, wallBaseY + 1.35 * S, az);
        af.rotation.y = ang;
        const ag = makeMesh(`apse_win_glass_${sgn > 0 ? 'l' : 'r'}`, winGlassGeo, matGlow, false);
        ag.position.set(ax + Math.sin(ang) * 0.02 * S, wallBaseY + 1.35 * S, az + Math.cos(ang) * 0.02 * S);
        ag.rotation.y = ang;
        animGroup.add(af, ag);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // ---- 8. Structure Knob 1: Flying Buttresses ----
    if (hasFlyingButtresses) {
        const pierW = 0.44 * S;
        const pierH = 2.05 * S;
        const pierX = Math.min(L.naveW * 0.5 + 0.64 * S, L.plinthW * 0.5 - pierW * 0.5 - 0.14 * S);
        const buttressZs = [-1.95 * S, -0.72 * S, 0.72 * S];
        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(pierW, pierH, pierW, 0.04 * S, 2, 2.5, 0.88));
        const capGeo = makeLatheProfile([[0, 0], [0.26 * S, 0], [0.16 * S, 0.26 * S], [0.03 * S, 0.56 * S], [0, 0.60 * S]], 4);

        for (const sgn of [-1, 1]) {
            for (const [bi, bz] of buttressZs.entries()) {
                if (hasBellTowerWing && sgn > 0 && bz > 0.1 * S) continue;
                const tag = `${sgn > 0 ? 'l' : 'r'}_${bi + 1}`;
                const pier = makeMesh(`buttress_pier_${tag}`, pierGeo, matStoneTrim);
                pier.position.set(sgn * pierX, wallBaseY + pierH * 0.5, bz);
                const cap = makeMesh(`buttress_cap_${tag}`, capGeo, matRoof);
                cap.position.set(sgn * pierX, wallBaseY + pierH - 0.02 * S, bz);
                cap.rotation.y = Math.PI * 0.25;
                animGroup.add(pier, cap);

                makeStrutBetween(
                    `buttress_flyer_${tag}`,
                    [sgn * (pierX - 0.06 * S), wallBaseY + pierH - 0.26 * S, bz],
                    [sgn * (L.naveW * 0.5 * L.wallTaper - 0.04 * S), wallBaseY + L.naveH - 0.34 * S, bz],
                    [0.11 * S, 0.09 * S],
                    matStoneTrim,
                    { parent: animGroup, embed: 0.05 * S }
                );
            }
        }
        pierGeo.dispose();
        capGeo.dispose();
    }

    // ---- 9. Structure Knob 2: Asymmetric Gothic Bell Tower Wing & Courtyard Lantern ----
    const towerNodes = [];
    if (hasBellTowerWing) {
        const towerX = Math.min(L.naveW * 0.5 + L.towerW * 0.26, L.plinthW * 0.5 - L.towerW * 0.5 - 0.12 * S);
        const towerZ = L.naveD * 0.30;

        const towerShaft = markNamedPart(makeMesh(
            'bell_tower_shaft',
            makeRoundedBox(L.towerW, L.towerH, L.towerW, 0.06 * S, 2, 2.45, 0.92),
            matStone
        ));
        towerShaft.position.set(towerX, wallBaseY + L.towerH * 0.5, towerZ);
        animGroup.add(towerShaft);
        towerNodes.push(towerShaft);

        const corniceY = wallBaseY + L.towerH;
        const towerCornice = makeMesh(
            'bell_tower_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.16 * S, 0.18 * S, L.towerW + 0.16 * S, 0.04 * S, 2, 2.5)),
            matStoneTrim
        );
        towerCornice.position.set(towerX, corniceY, towerZ);
        animGroup.add(towerCornice);

        // Belfry open-arch chamber
        const belfryBaseY = corniceY + 0.06 * S;
        const belfryW = L.towerW * 0.86;
        const belfryPostGeo = makeRoundedBox(0.24 * S, L.belfryH, 0.24 * S, 0.03 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bp = makeMesh(`belfry_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, belfryPostGeo, matStoneTrim);
                bp.position.set(towerX + sx * (belfryW * 0.42), belfryBaseY + L.belfryH * 0.5, towerZ + sz * (belfryW * 0.42));
                animGroup.add(bp);
            }
        }
        belfryPostGeo.dispose();

        // Hanging brass church bell inside belfry
        const bellYoke = makeMesh(
            'belfry_bell_yoke',
            makeRoundedBox(belfryW * 0.82, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5),
            matTimber
        );
        bellYoke.position.set(towerX, belfryBaseY + L.belfryH - 0.18 * S, towerZ);
        const bellGeo = makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.20 * S, 0.14 * S],
            [0.14 * S, 0.40 * S],
            [0.09 * S, 0.54 * S],
            [0, 0.58 * S]
        ], 12);
        const bellMesh = markNamedPart(makeMesh('belfry_brass_bell', bellGeo, matBrass));
        bellMesh.position.set(towerX, belfryBaseY + L.belfryH - 0.78 * S, towerZ);
        animGroup.add(bellYoke, bellMesh);

        // Belfry cap & tall 4-sided Gothic spire
        const spireBaseY = belfryBaseY + L.belfryH;
        const belfryCap = makeMesh(
            'belfry_cap',
            makeRoundedBox(L.towerW + 0.14 * S, 0.16 * S, L.towerW + 0.14 * S, 0.04 * S, 2, 2.5),
            matStoneTrim
        );
        belfryCap.position.set(towerX, spireBaseY, towerZ);
        const spireGeo = makeLatheProfile([
            [0, 0],
            [L.towerW * 0.72, 0],
            [L.towerW * 0.46, L.spireH * 0.36],
            [L.towerW * 0.18, L.spireH * 0.76],
            [0.04 * S, L.spireH],
            [0, L.spireH + 0.05 * S]
        ], 4);
        const towerSpire = markNamedPart(makeMesh('bell_tower_spire', spireGeo, matRoof));
        towerSpire.position.set(towerX, spireBaseY + 0.04 * S, towerZ);
        towerSpire.rotation.y = Math.PI * 0.25;
        animGroup.add(belfryCap, towerSpire);
        towerNodes.push(towerSpire);

        const spireFinialY = spireBaseY + L.spireH + 0.06 * S;
        const spireCrossV = makeMesh('spire_cross_vert', makeRoundedBox(0.08 * S, 0.64 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
        spireCrossV.position.set(towerX, spireFinialY + 0.28 * S, towerZ);
        const spireCrossH = makeMesh('spire_cross_arm', makeRoundedBox(0.38 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
        spireCrossH.position.set(towerX, spireFinialY + 0.40 * S, towerZ);
        animGroup.add(spireCrossV, spireCrossH);

        // Circular Gothic clock face on +Z tower facade
        const clockY = wallBaseY + L.towerH * 0.78;
        const taperAtClock = 1 - 0.08 * 0.78;
        const clockBezel = makeMesh(
            'tower_clock_bezel',
            makeLatheProfile([[0, 0], [0.42 * S, 0], [0.42 * S, 0.08 * S], [0, 0.08 * S]], 16),
            matIron
        );
        clockBezel.position.set(towerX, clockY, towerZ + L.towerW * 0.5 * taperAtClock + 0.02 * S);
        clockBezel.rotation.x = Math.PI * 0.5;
        animGroup.add(clockBezel);

        mountSurfaceDecal('tower_clock_face', clockBezel, clockDecalMat, [0.74 * S, 0.74 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
        });

        // Asymmetric opposite-side wrought-iron courtyard lantern post (clamped inside plinth)
        const lampX = -Math.min(L.naveW * 0.5 + 0.55 * S, L.plinthW * 0.5 - 0.34 * S);
        const lampZ = Math.min(L.naveD * 0.5 + 0.45 * S, L.plinthD * 0.5 - 0.34 * S);
        const lampBase = makeMesh('courtyard_lamp_base', makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 1, 2.5), matStoneTrim);
        lampBase.position.set(lampX, wallBaseY + 0.13 * S, lampZ);
        const lampPost = makeMesh(
            'courtyard_lamp_post',
            makeLatheProfile([[0, 0], [0.07 * S, 0], [0.045 * S, 1.48 * S], [0, 1.50 * S]], 8),
            matIron
        );
        lampPost.position.set(lampX, wallBaseY + 0.22 * S, lampZ);
        const lampHead = makeMesh('courtyard_lamp_glow', makeRoundedBox(0.22 * S, 0.30 * S, 0.22 * S, 0.04 * S, 1, 2.5), matGlow, false);
        lampHead.position.set(lampX, wallBaseY + 1.82 * S, lampZ);
        const lampCap = makeMesh(
            'courtyard_lamp_cap',
            makeLatheProfile([[0, 0], [0.18 * S, 0], [0.06 * S, 0.16 * S], [0, 0.19 * S]], 4),
            matIron
        );
        lampCap.position.set(lampX, wallBaseY + 1.95 * S, lampZ);
        lampCap.rotation.y = Math.PI * 0.25;
        animGroup.add(lampBase, lampPost, lampHead, lampCap);
    }

    // ---- 10. Grounded Courtyard Cypress Shrubs (Clamped Inside Plinth) ----
    const shrubGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.92, seed: 17 });
    const shrubCoords = [
        [1, -Math.min(1.62 * S, L.plinthW * 0.5 - 0.42 * S), Math.min(L.naveD * 0.5 + 0.44 * S, L.plinthD * 0.5 - 0.42 * S)],
        [2, Math.min(1.62 * S, L.plinthW * 0.5 - 0.42 * S), Math.min(L.naveD * 0.5 + 0.44 * S, L.plinthD * 0.5 - 0.42 * S)]
    ];
    for (const [si, sx, sz] of shrubCoords) {
        const shrub = makeMesh(`church_cypress_${si}`, shrubGeo, matFoliage);
        shrub.position.set(sx, wallBaseY + 0.40 * S, sz);
        shrub.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // ---- 11. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.16 * S, L.naveD * 0.5 + 0.78 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofPeakY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + portalH + 0.55 * S, portalZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, naveWalls, naveRoof, apseBody], { name: 'col_church_nave', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerNodes.length > 0) {
        addAutoCollider(towerNodes, { name: 'col_church_bell_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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