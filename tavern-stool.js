// Asset: tavern_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan wood & forged-iron tavern stool with optional tufted leather cushion and curved backrest.
export const meta = {
    id: 'tavern_stool',
    name: 'Tavern Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'surface_placement', 'tavern_prop'],
    sceneTags: ['stool', 'tavern', 'furniture', 'seating', 'wood', 'iron', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'dark_walnut', 'hearth_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatDiameter: { type: 'number', group: 'proportion', default: 0.38, min: 0.34, max: 0.44, step: 0.02 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        hasBackrest: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Classic Tavern Stool',
            values: { colorway: 'aged_oak', accentColor: '', seatDiameter: 0.38, hasCushion: true, hasBackrest: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Oak Stool',
            values: { colorway: 'hearth_pine', accentColor: '', seatDiameter: 0.34, hasCushion: false, hasBackrest: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Innkeeper High-Back Stool',
            values: { colorway: 'dark_walnut', accentColor: '', seatDiameter: 0.44, hasCushion: true, hasBackrest: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Hearthside Night Stool',
            values: { colorway: 'aged_oak', accentColor: '#FF9E2C', seatDiameter: 0.40, hasCushion: true, hasBackrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Timber Backrest Stool',
            values: { colorway: 'dark_walnut', accentColor: '#D4A24C', seatDiameter: 0.36, hasCushion: false, hasBackrest: true, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['tavern_oak_table', 'tavern_bar_counter', 'wooden_ale_tankard', 'wrought_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeStrutBetween, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'dark_walnut', 'hearth_pine'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatDiameter = clamp(options.seatDiameter, 0.34, 0.44, 0.38);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, seatDiameter, hasCushion, hasBackrest, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak: { wood: '#8E5E34', woodDark: '#6A4322', leather: '#7D352B', iron: '#3A4048', brass: '#D4A24C', glow: '#FF9E2C' },
        dark_walnut: { wood: '#5C3A21', woodDark: '#422816', leather: '#2F4F3E', iron: '#2F343C', brass: '#CFA052', glow: '#FFB84D' },
        hearth_pine: { wood: '#B4824E', woodDark: '#8A5D33', leather: '#5A3A22', iron: '#434A54', brass: '#D9AE5B', glow: '#FF8A3D' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSeat = seatDiameter * 0.5 * S;
    const seatH = 0.46 * S;
    const seatThick = 0.056 * S;
    const seatBotY = seatH - seatThick;
    const cushionH = hasCushion ? 0.042 * S : 0;

    const L = strictLayout({
        S,
        rSeat,
        seatH,
        seatThick,
        seatBotY,
        apronH: 0.048 * S,
        apronBotY: seatBotY - 0.046 * S,
        rApron: rSeat * 0.80,
        rTopLeg: rSeat * 0.68,
        rFoot: rSeat * 0.98,
        rLegBase: 0.017 * S,
        rLegMid: 0.023 * S,
        rLegTop: 0.025 * S,
        uRing: 0.34,
        uStretch: 0.64,
        cushionH,
        rCushion: rSeat * 0.88,
        seatSurfaceY: seatH + cushionH,
        backH: 0.30 * S,
        plaqueDia: 0.068 * S
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood,
        roughness: Math.max(0.70, roleProfile.roughnessLadder.fabricOrWood || 0.74),
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_stool_wood_dark', 'wood_natural', {
        color: pal.woodDark,
        roughness: 0.78,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_stool_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'leather',
        weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_stool_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.54,
        hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stool_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B659';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7DF9C';
        ctx.font = `700 ${Math.round(w * 0.36)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', cx, cy + h * 0.02, w * 0.62);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_wood_dark) matByName.mat_stool_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.15);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // Primary: Sculpted dished oak seat + under-apron collar + forged iron hoop
    const seatProfile = [
        [0, L.seatBotY],
        [L.rSeat * 0.86, L.seatBotY],
        [L.rSeat * 0.98, L.seatBotY + L.seatThick * 0.18],
        [L.rSeat, L.seatBotY + L.seatThick * 0.50],
        [L.rSeat * 0.98, L.seatH - 0.008 * S],
        [L.rSeat * 0.88, L.seatH],
        [L.rSeat * 0.50, L.seatH - 0.005 * S],
        [0, L.seatH - 0.008 * S]
    ];
    const seatGeo = bakeConvexEdgeHighlight(makeLatheProfile(seatProfile, 24));
    const seatMesh = markNamedPart(makeMesh('stool_seat_top', seatGeo, matWood));
    animGroup.add(seatMesh);

    const apronProfile = [
        [0, L.apronBotY],
        [L.rApron * 0.90, L.apronBotY],
        [L.rApron, L.apronBotY + 0.012 * S],
        [L.rApron * 1.02, L.seatBotY + 0.012 * S],
        [0, L.seatBotY + 0.012 * S]
    ];
    const apronGeo = makeLatheProfile(apronProfile, 16);
    const apronMesh = markNamedPart(makeMesh('stool_under_apron', apronGeo, matWoodDark));
    animGroup.add(apronMesh);

    const hoopPts = [];
    const hoopSteps = 24;
    const rHoop = L.rSeat + 0.004 * S;
    const hoopY = L.seatBotY + L.seatThick * 0.50;
    for (let i = 0; i < hoopSteps; i++) {
        const a = (i / hoopSteps) * Math.PI * 2;
        hoopPts.push([Math.cos(a) * rHoop, hoopY, Math.sin(a) * rHoop]);
    }
    const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, 0.011 * S, 24, 8, {
        profile: 'strap', aspect: 2.2, closed: true, normalHint: [0, 1, 0]
    }));
    const hoopMesh = markNamedPart(makeMesh('stool_seat_band', hoopGeo, matIron));
    animGroup.add(hoopMesh);

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rivet = makeMesh(`stool_rim_rivet_${i}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(a) * (rHoop + 0.004 * S), hoopY, Math.sin(a) * (rHoop + 0.004 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Splayed turned legs, iron ferrules, corner gussets, stretchers, and footrest ring
    const upVec = new THREE.Vector3(0, 1, 0);
    const legTopY = L.seatBotY + 0.014 * S;
    const legSamplePts = [];
    const stretchPts = [];
    const ringPts = [];

    const firstFoot = new THREE.Vector3(L.rFoot, 0, 0);
    const firstTop = new THREE.Vector3(L.rTopLeg, legTopY, 0);
    const legLen = firstTop.distanceTo(firstFoot);

    const legProfile = [
        [0, 0],
        [L.rLegBase, 0],
        [L.rLegBase * 1.12, legLen * 0.14],
        [L.rLegMid, legLen * 0.34],
        [L.rLegMid * 1.16, legLen * 0.38],
        [L.rLegMid * 0.96, legLen * 0.44],
        [L.rLegMid * 1.06, legLen * 0.66],
        [L.rLegTop, legLen * 0.88],
        [L.rLegTop * 0.92, legLen],
        [0, legLen]
    ];
    const legGeo = makeLatheProfile(legProfile, 12);

    const ferruleProfile = [
        [0, 0],
        [L.rLegBase * 1.16, 0],
        [L.rLegBase * 1.24, 0.048 * S],
        [L.rLegBase * 1.05, 0.056 * S],
        [0, 0.056 * S]
    ];
    const ferruleGeo = makeLatheProfile(ferruleProfile, 10);
    const collarGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rLegMid * 1.28, -0.016 * S],
        [L.rLegMid * 1.32, 0],
        [L.rLegMid * 1.28, 0.016 * S],
        [0, 0.016 * S]
    ], 10);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.056 * S, 0.006 * S, 2, roleProfile.smoothness));

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const pFoot = new THREE.Vector3(Math.cos(a) * L.rFoot, 0, Math.sin(a) * L.rFoot);
        const pTop = new THREE.Vector3(Math.cos(a) * L.rTopLeg, legTopY, Math.sin(a) * L.rTopLeg);
        const dir = pTop.clone().sub(pFoot).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

        const leg = markNamedPart(makeMesh(`stool_leg_${i}`, legGeo, matWood));
        leg.position.copy(pFoot);
        leg.quaternion.copy(quat);
        leg.rotation.y += (rand() - 0.5) * 0.04;
        animGroup.add(leg);

        const fer = makeMesh(`stool_ferrule_${i}`, ferruleGeo, matIron);
        fer.position.copy(pFoot);
        fer.quaternion.copy(quat);
        animGroup.add(fer);

        const pRing = pFoot.clone().lerp(pTop, L.uRing);
        ringPts.push([pRing.x, pRing.y, pRing.z]);
        const collar = makeMesh(`stool_ring_collar_${i}`, collarGeo, matIron);
        collar.position.copy(pRing);
        collar.quaternion.copy(quat);
        animGroup.add(collar);

        const pStretch = pFoot.clone().lerp(pTop, L.uStretch);
        stretchPts.push([pStretch.x, pStretch.y, pStretch.z]);
        legSamplePts.push({ a, pFoot, pTop });

        const brk = makeMesh(`stool_bracket_${i}`, bracketGeo, matIron);
        const rBrk = L.rTopLeg + 0.012 * S;
        brk.position.set(Math.cos(a) * rBrk, L.apronBotY + 0.020 * S, Math.sin(a) * rBrk);
        brk.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(brk);
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    collarGeo.dispose();
    bracketGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const next = (i + 1) % 4;
        makeStrutBetween(`stool_stretcher_${i}`, stretchPts[i], stretchPts[next], 0.013 * S, matWoodDark, {
            parent: animGroup, embed: 0.016 * S, radialSeg: 8
        });
    }

    const rFootRing = L.rFoot + (L.rTopLeg - L.rFoot) * L.uRing;
    const yFootRing = legTopY * L.uRing;
    const footRingPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        footRingPts.push([Math.cos(a) * rFootRing, yFootRing, Math.sin(a) * rFootRing]);
    }
    const footRingGeo = makeTaperedTube(footRingPts, 0.011 * S, 24, 8, {
        profile: 'round', closed: true, normalHint: [0, 1, 0]
    });
    const footRingMesh = markNamedPart(makeMesh('stool_footrest_ring', footRingGeo, matIron));
    animGroup.add(footRingMesh);

    // Front brass tavern medallion + circular canvas decal + subtle night cabochon
    const plaqueCircle = [];
    const rPlaque = L.plaqueDia * 0.5;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        plaqueCircle.push([Math.cos(a) * rPlaque, Math.sin(a) * rPlaque]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaqueCircle, 0.014 * S, 0.003 * S, { axis: 'z' }));
    const plaqueMesh = markNamedPart(makeMesh('stool_plaque_frame', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, hoopY - 0.006 * S, rHoop + 0.009 * S);
    animGroup.add(plaqueMesh);
    mountSurfaceDecal('stool_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueDia * 0.84, L.plaqueDia * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const nightStudGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const nightStud = makeMesh('stool_night_stud', nightStudGeo, matGlow, false);
    nightStud.position.set(0, hoopY - 0.006 * S - rPlaque * 0.88, rHoop + 0.016 * S);
    animGroup.add(nightStud);
    nightStudGeo.dispose();

    // Asymmetric side forged-iron tankard/bag hook (+X) & rear forged maker plate (-Z)
    const hookPlate = makeMesh('stool_hook_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, 0.042 * S, 0.004 * S, 2, 2.5)), matIron);
    hookPlate.position.set(rHoop + 0.005 * S, L.apronBotY + 0.032 * S, 0);
    animGroup.add(hookPlate);

    const ringLoopPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        ringLoopPts.push([
            rHoop + 0.028 * S + Math.cos(a) * 0.008 * S,
            L.apronBotY + 0.010 * S + Math.sin(a) * 0.024 * S,
            Math.cos(a) * 0.022 * S
        ]);
    }
    const hookRing = markNamedPart(makeMesh('stool_hook_ring', makeTaperedTube(ringLoopPts, 0.0055 * S, 14, 6, { closed: true }), matBrass));
    animGroup.add(hookRing);

    const rearPlate = markNamedPart(makeMesh('stool_rear_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.014 * S, 0.005 * S, 2, 2.5)), matIron));
    rearPlate.position.set(0, hoopY - 0.004 * S, -(rHoop + 0.005 * S));
    animGroup.add(rearPlate);

    // Optional structure: Plump tufted leather cushion
    if (hasCushion) {
        const cBaseY = L.seatH - 0.008 * S;
        const cushionProfile = [
            [0, cBaseY],
            [L.rCushion * 0.94, cBaseY],
            [L.rCushion, cBaseY + L.cushionH * 0.35],
            [L.rCushion * 0.96, cBaseY + L.cushionH * 0.72],
            [L.rCushion * 0.78, cBaseY + L.cushionH * 0.96],
            [L.rCushion * 0.36, L.seatSurfaceY],
            [0.018 * S, L.seatSurfaceY - 0.005 * S],
            [0, L.seatSurfaceY - 0.008 * S]
        ];
        const cushionMesh = markNamedPart(makeMesh('stool_cushion_pad', makeLatheProfile(cushionProfile, 24), matLeather));
        animGroup.add(cushionMesh);

        const pipePts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            pipePts.push([Math.cos(a) * (L.rCushion + 0.002 * S), cBaseY + L.cushionH * 0.22, Math.sin(a) * (L.rCushion + 0.002 * S)]);
        }
        const pipeMesh = makeMesh('stool_cushion_piping', makeTaperedTube(pipePts, 0.006 * S, 24, 6, { closed: true }), matWoodDark);
        animGroup.add(pipeMesh);

        const tuftBtn = makeMesh('stool_cushion_button', makeLatheProfile([
            [0, L.seatSurfaceY - 0.010 * S],
            [0.014 * S, L.seatSurfaceY - 0.006 * S],
            [0.012 * S, L.seatSurfaceY + 0.002 * S],
            [0, L.seatSurfaceY + 0.004 * S]
        ], 12), matBrass);
        animGroup.add(tuftBtn);

        const strapGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const strap = makeMesh(`stool_cushion_strap_${i}`, strapGeo, matWoodDark);
            strap.position.set(Math.cos(a) * (L.rCushion + 0.004 * S), cBaseY + 0.006 * S, Math.sin(a) * (L.rCushion + 0.004 * S));
            strap.rotation.y = -a + Math.PI * 0.5;
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    // Optional structure: Low curved tavern backrest with forged iron rear braces
    if (hasBackrest) {
        const stileSpanX = L.rSeat * 0.56;
        const stileBaseZ = -L.rSeat * 0.72;
        const stileTopZ = -L.rSeat * 0.94;
        const stileBotY = L.seatBotY + 0.014 * S;
        const stileTopY = L.seatH + L.backH;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`stool_back_stile_${tag}`,
                [sgn * stileSpanX, stileBotY, stileBaseZ],
                [sgn * (stileSpanX * 1.06), stileTopY, stileTopZ],
                [0.017 * S, 0.014 * S], matWood, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 });

            makeStrutBetween(`stool_back_strap_${tag}`,
                [sgn * stileSpanX, L.seatBotY + 0.016 * S, stileBaseZ - 0.015 * S],
                [sgn * (stileSpanX * 1.04), stileTopY - 0.04 * S, stileTopZ - 0.015 * S],
                0.007 * S, matIron, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });

            const bRiv = makeMesh(`stool_back_rivet_${tag}`, new THREE.SphereGeometry(0.008 * S, 8, 6), matBrass);
            bRiv.position.set(sgn * (stileSpanX * 1.04), stileTopY - 0.055 * S, stileTopZ - 0.022 * S);
            animGroup.add(bRiv);
        }

        const railGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.rSeat * 1.56, 0.095 * S, 0.024 * S, 0.042 * S, 0.008 * S, { segX: 14, segY: 6 }));
        const railMesh = markNamedPart(makeMesh('stool_back_rail', railGeo, matWood));
        railMesh.position.set(0, stileTopY - 0.045 * S, stileTopZ + 0.018 * S);
        railMesh.rotation.y = Math.PI;
        animGroup.add(railMesh);

        const splat = makeMesh('stool_back_splat', makeRoundedBox(0.058 * S, L.backH * 0.72, 0.018 * S, 0.006 * S, 2, 2.5), matWoodDark);
        splat.position.set(0, L.seatH + L.backH * 0.44, (stileBaseZ + stileTopZ) * 0.5);
        splat.rotation.x = -0.14;
        animGroup.add(splat);
    }

    addSocket('seat_point', animGroup, [0, L.seatSurfaceY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('side_hook', animGroup, [rHoop + 0.036 * S, L.apronBotY + 0.010 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_tavern_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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