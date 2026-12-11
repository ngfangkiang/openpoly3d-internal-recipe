// Asset: two_handled_cup_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'two_handled_cup_icon',
    name: 'Two-Handled Cup Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'award_trophy'],
    sceneTags: ['ui', 'icon', 'cup', 'trophy', 'chalice', 'award', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'saas_cobalt', 'mint_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.84, max: 1.18, step: 0.06 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Cup Icon', values: { colorway: 'royal_gold', accentColor: '', bowlWidth: 1.0, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Ceramic Cup', values: { colorway: 'mint_ceramic', accentColor: '', bowlWidth: 0.84, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champion Chalice', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', bowlWidth: 1.18, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Cobalt Award', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', bowlWidth: 1.06, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Plaque Trophy', values: { colorway: 'saas_cobalt', accentColor: '#FF3B6B', bowlWidth: 1.12, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['laurel_medal_icon', 'crown_award_icon', 'star_ribbon_badge', 'podium_rank_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'saas_cobalt', 'mint_ceramic'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlWidth = clamp(options.bowlWidth, 0.84, 1.18, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowlWidth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        royal_gold: {
            body: '#E8B858',
            metal: '#D4A24C',
            plinth: '#262228',
            velvet: '#7A2334',
            liquid: '#FF9E2C',
            glow: '#FF9E2C'
        },
        saas_cobalt: {
            body: '#DCE6F2',
            metal: '#2F6FD6',
            plinth: '#232833',
            velvet: '#1C3664',
            liquid: '#38BDF8',
            glow: '#00E5FF'
        },
        mint_ceramic: {
            body: '#E6F5EE',
            metal: '#3B8C5A',
            plinth: '#263038',
            velvet: '#234F3A',
            liquid: '#4ADE80',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.16 * S : 0;
    const footBaseY = hasPedestal ? plinthH + 0.018 * S : 0;
    const footH = 0.13 * S;
    const stemH = 0.22 * S;
    const bowlBaseY = footBaseY + footH + stemH - 0.025 * S;
    const bowlH = 0.48 * S;
    const rBowl = 0.26 * bowlWidth * S;
    const bowlTopY = bowlBaseY + bowlH;

    const L = strictLayout({
        S,
        bowlWidth,
        plinthW: 0.72 * S,
        plinthH,
        plinthD: 0.56 * S,
        padW: 0.54 * S,
        padH: 0.024 * S,
        padD: 0.42 * S,
        footBaseY,
        footH,
        rFoot: 0.21 * S,
        stemBaseY: footBaseY + footH - 0.016 * S,
        stemH,
        rStem: 0.068 * S,
        bowlBaseY,
        bowlH,
        rBowl,
        rRim: rBowl * 1.06,
        bowlTopY,
        handleSpanX: rBowl + 0.155 * S,
        medallionDiam: 0.18 * S,
        coreY: bowlTopY + 0.13 * S,
        rOrbit: rBowl + 0.24 * S,
        labelY: bowlTopY + 0.34 * S
    });

    const matBody = makeMat('mat_cup_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.22, hdrClearcoat: 0.65, hdrMetalness: 0.72
    });
    const matMetal = makeMat('mat_cup_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_cup_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_cup_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiquid = makeMat('mat_cup_liquid', 'glass_clear', {
        color: pal.liquid, roughness: 0.10, metalness: 0.12, hdrClearcoat: 0.92
    });
    const matGlow = makeMat('mat_cup_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cup_body) matByName.mat_cup_body.color.set(p.body);
        if (matByName.mat_cup_metal) matByName.mat_cup_metal.color.set(p.metal);
        if (matByName.mat_cup_plinth) matByName.mat_cup_plinth.color.set(p.plinth);
        if (matByName.mat_cup_velvet) matByName.mat_cup_velvet.color.set(p.velvet);
        if (matByName.mat_cup_liquid) matByName.mat_cup_liquid.color.set(p.liquid);
        if (matByName.mat_cup_glow) {
            matByName.mat_cup_glow.color.set(g);
            setDayEmissive(matByName.mat_cup_glow, g, 0.35);
            setNightEmissive(matByName.mat_cup_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'cup_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const velvetPad = markNamedPart(makeMesh(
            'cup_plinth_velvet_pad',
            makeRoundedBox(L.padW, L.padH, L.padD, 0.014 * S, 2, 2.4),
            matVelvet
        ));
        velvetPad.position.set(0, L.plinthH + L.padH * 0.35, 0);
        animGroup.add(velvetPad);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`cup_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(pFoot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'cup_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cup_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHAMPION', w * 0.5, h * 0.40, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.22, h * 0.68, w * 0.56, 14);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('cup_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearVent = makeMesh(
            'cup_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.56, 0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S),
            matMetal
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);
    }

    const footGeoProfile = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot, 0.028 * S],
        [L.rFoot * 0.88, 0.045 * S],
        [L.rFoot * 0.82, 0.068 * S],
        [L.rFoot * 0.60, 0.095 * S],
        [L.rStem * 1.38, L.footH],
        [0, L.footH]
    ], 24);
    const cupFoot = markNamedPart(makeMesh('cup_foot_base', footGeoProfile, matMetal));
    cupFoot.position.set(0, L.footBaseY, 0);
    animGroup.add(cupFoot);

    const footTrimRing = makeMesh('cup_foot_velvet_ring', new THREE.TorusGeometry(L.rFoot * 0.90, 0.014 * S, 8, 24), matVelvet);
    footTrimRing.rotation.x = Math.PI * 0.5;
    footTrimRing.position.set(0, L.footBaseY + 0.036 * S, 0);
    animGroup.add(footTrimRing);

    const stemGeoProfile = makeLatheProfile([
        [0, 0],
        [L.rStem * 1.24, 0],
        [L.rStem * 0.92, L.stemH * 0.24],
        [L.rStem * 1.48, L.stemH * 0.50],
        [L.rStem * 0.88, L.stemH * 0.76],
        [L.rStem * 1.36, L.stemH],
        [0, L.stemH]
    ], 22);
    const cupStem = markNamedPart(makeMesh('cup_stem_baluster', stemGeoProfile, matBody));
    cupStem.position.set(0, L.stemBaseY, 0);
    animGroup.add(cupStem);

    const collarGeo = new THREE.TorusGeometry(L.rStem * 1.32, 0.018 * S, 8, 22);
    const stemCollarBot = makeMesh('cup_stem_collar_bot', collarGeo, matMetal);
    stemCollarBot.rotation.x = Math.PI * 0.5;
    stemCollarBot.position.set(0, L.stemBaseY + 0.018 * S, 0);
    const stemCollarTop = makeMesh('cup_stem_collar_top', collarGeo, matMetal);
    stemCollarTop.rotation.x = Math.PI * 0.5;
    stemCollarTop.position.set(0, L.stemBaseY + L.stemH - 0.016 * S, 0);
    animGroup.add(stemCollarBot, stemCollarTop);
    collarGeo.dispose();

    const bowlGeoProfile = makeLatheProfile([
        [0, 0],
        [L.rStem * 1.28, 0],
        [L.rBowl * 0.58, L.bowlH * 0.10],
        [L.rBowl * 0.84, L.bowlH * 0.28],
        [L.rBowl * 0.96, L.bowlH * 0.54],
        [L.rBowl * 1.00, L.bowlH * 0.82],
        [L.rRim, L.bowlH * 0.96],
        [L.rRim * 0.97, L.bowlH],
        [L.rRim * 0.84, L.bowlH],
        [L.rBowl * 0.84, L.bowlH * 0.84],
        [L.rBowl * 0.70, L.bowlH * 0.34],
        [0, L.bowlH * 0.24]
    ], 26);
    const cupBowl = markNamedPart(makeMesh('cup_bowl_body', bowlGeoProfile, matBody));
    cupBowl.position.set(0, L.bowlBaseY, 0);
    animGroup.add(cupBowl);

    const rimTorus = markNamedPart(makeMesh('cup_rim_lip', new THREE.TorusGeometry(L.rRim * 0.94, 0.026 * S, 10, 26), matMetal));
    rimTorus.rotation.x = Math.PI * 0.5;
    rimTorus.position.set(0, L.bowlTopY - 0.006 * S, 0);
    animGroup.add(rimTorus);

    const waistBand = makeMesh('cup_waist_band', new THREE.TorusGeometry(L.rBowl * 0.97, 0.016 * S, 8, 26), matMetal);
    waistBand.rotation.x = Math.PI * 0.5;
    waistBand.position.set(0, L.bowlBaseY + L.bowlH * 0.54, 0);
    animGroup.add(waistBand);

    const liquidGeo = makeLatheProfile([
        [0, 0],
        [L.rBowl * 0.83, 0],
        [L.rBowl * 0.82, 0.024 * S],
        [L.rBowl * 0.45, 0.032 * S],
        [0, 0.034 * S]
    ], 22);
    const cupLiquid = markNamedPart(makeMesh('cup_liquid_surface', liquidGeo, matLiquid));
    cupLiquid.position.set(0, L.bowlBaseY + L.bowlH * 0.76, 0);
    animGroup.add(cupLiquid);

    const fluteGeo = makeRoundedBox(0.026 * S, L.bowlH * 0.28, 0.026 * S, 0.008 * S, 2, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const flute = makeMesh(`cup_belly_flute_${i}`, fluteGeo, matMetal);
        flute.position.set(
            Math.cos(ang) * L.rBowl * 0.82,
            L.bowlBaseY + L.bowlH * 0.28,
            Math.sin(ang) * L.rBowl * 0.82
        );
        flute.rotation.y = -ang;
        flute.rotation.z = 0.22;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const ferruleGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.072 * S, 0.016 * S, 2, 2.5);
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const pts = [
            [sx * (L.rBowl * 0.88), L.bowlBaseY + L.bowlH * 0.82, 0],
            [sx * (L.handleSpanX * 0.96), L.bowlBaseY + L.bowlH * 0.84, 0],
            [sx * (L.handleSpanX), L.bowlBaseY + L.bowlH * 0.58, 0],
            [sx * (L.handleSpanX * 0.90), L.bowlBaseY + L.bowlH * 0.30, 0],
            [sx * (L.rBowl * 0.72), L.bowlBaseY + L.bowlH * 0.22, 0]
        ];
        const handleGeo = makeTaperedTube(
            pts,
            [0.028 * S, 0.032 * S, 0.030 * S, 0.026 * S, 0.024 * S],
            18, 10,
            { profile: 'strap', aspect: 0.62, widthHint: [0, 0, 1], capEnds: true }
        );
        const handleMesh = markNamedPart(makeMesh(`cup_handle_${side}`, handleGeo, matMetal));
        animGroup.add(handleMesh);

        const ferrTop = makeMesh(`cup_handle_ferrule_top_${side}`, ferruleGeo, matMetal);
        ferrTop.position.set(sx * (L.rBowl * 0.97), L.bowlBaseY + L.bowlH * 0.82, 0);
        const ferrBot = makeMesh(`cup_handle_ferrule_bot_${side}`, ferruleGeo, matMetal);
        ferrBot.position.set(sx * (L.rBowl * 0.82), L.bowlBaseY + L.bowlH * 0.22, 0);
        animGroup.add(ferrTop, ferrBot);

        const rivTop = makeMesh(`cup_handle_rivet_top_${side}`, rivetGeo, matBody);
        rivTop.position.set(sx * (L.rBowl * 1.00), L.bowlBaseY + L.bowlH * 0.82, 0.028 * S);
        const rivBot = makeMesh(`cup_handle_rivet_bot_${side}`, rivetGeo, matBody);
        rivBot.position.set(sx * (L.rBowl * 0.85), L.bowlBaseY + L.bowlH * 0.22, 0.028 * S);
        animGroup.add(rivTop, rivBot);
    }
    ferruleGeo.dispose();
    rivetGeo.dispose();

    const medallionGeo = makeLatheProfile([
        [0, 0],
        [L.medallionDiam * 0.52, 0],
        [L.medallionDiam * 0.52, 0.024 * S],
        [L.medallionDiam * 0.46, 0.034 * S],
        [0, 0.034 * S]
    ], 24);
    const medallionBezel = markNamedPart(makeMesh('cup_front_medallion_bezel', medallionGeo, matMetal));
    medallionBezel.rotation.x = Math.PI * 0.5;
    medallionBezel.position.set(0, L.bowlBaseY + L.bowlH * 0.54, L.rBowl * 0.91);
    animGroup.add(medallionBezel);

    const matEmblem = makeCanvasDecal('mat_cup_emblem_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#181D29';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r - 14, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r * 0.58 : r * 0.26;
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('cup_front_medallion_face', medallionBezel, matEmblem, [L.medallionDiam * 0.84, L.medallionDiam * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearCrest = makeMesh('cup_rear_hallmark_plate', makeRoundedBox(0.13 * S, 0.10 * S, 0.032 * S, 0.012 * S, 2, 2.5), matMetal);
    rearCrest.position.set(0, L.bowlBaseY + L.bowlH * 0.54, -L.rBowl * 0.94);
    const rearStud = makeMesh('cup_rear_hallmark_stud', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow);
    rearStud.position.set(0, L.bowlBaseY + L.bowlH * 0.54, -L.rBowl * 0.94 - 0.014 * S);
    animGroup.add(rearCrest, rearStud);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('cup_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    const coreCollar = makeMesh('cup_core_halo_ring', new THREE.TorusGeometry(0.155 * S, 0.012 * S, 8, 22), matMetal, false);
    coreCollar.rotation.x = Math.PI * 0.5;
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreGem, coreCollar);

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bowlBaseY + L.bowlH * 0.54, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitRing = makeMesh('cup_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28), matMetal, false);
        orbitRing.rotation.set(0.42, 0, 0.24);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);

        const orbGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const orb = makeMesh(`cup_orbit_orb_${idx}`, orbGeo, matGlow, false);
            orb.position.set(sgn * L.rOrbit * Math.cos(0.24), sgn * L.rOrbit * Math.sin(0.24), 0);
            orb.userData.allowFloat = true;
            ringPivot.add(orb);
        }
        orbGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cup_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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