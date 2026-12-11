// Asset: round_wooden_stool | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'round_wooden_stool',
    name: 'Round Wooden Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'surface_placement', 'stackable_prop'],
    sceneTags: ['stool', 'wood', 'furniture', 'interior', 'seating', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'nordic_ash'] },
        seatHeight: { type: 'number', group: 'proportion', default: 0.45, min: 0.42, max: 0.48, step: 0.02 },
        legCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 4, step: 1 },
        hasFootRing: { type: 'boolean', group: 'structure', default: true },
        hasSeatCushion: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.06, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Artisan Oak Stool', values: { colorway: 'warm_oak', seatHeight: 0.45, legCount: 4, hasFootRing: true, hasSeatCushion: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Leg Ash', values: { colorway: 'nordic_ash', seatHeight: 0.42, legCount: 3, hasFootRing: false, hasSeatCushion: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Cushioned Walnut Tall', values: { colorway: 'dark_walnut', seatHeight: 0.48, legCount: 4, hasFootRing: true, hasSeatCushion: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Evening Bistro Walnut', values: { colorway: 'dark_walnut', seatHeight: 0.46, legCount: 4, hasFootRing: true, hasSeatCushion: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Tripod Cushioned', values: { colorway: 'nordic_ash', seatHeight: 0.44, legCount: 3, hasFootRing: true, hasSeatCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_cafe_table', 'artisan_bar_counter', 'woven_floor_rug', 'brass_pendant_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'nordic_ash'], 'warm_oak');
    const seatHeight = clamp(options.seatHeight, 0.42, 0.48, 0.45);
    const legCount = clampInt(options.legCount, 3, 4, 4);
    const hasFootRing = options.hasFootRing !== undefined ? Boolean(options.hasFootRing) : true;
    const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.94, 1.06, 1.0);

    setAppliedOptions({ colorway, seatHeight, legCount, hasFootRing, hasSeatCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', metal: '#D4A24C', rubber: '#333840', cushion: '#3B8C5A', strap: '#5A3A22', glow: '#FF9E2C', ink: '#4A2E16' },
        dark_walnut: { wood: '#6E4726', woodDark: '#4A2F19', metal: '#C69546', rubber: '#282C33', cushion: '#C93B4B', strap: '#3E2514', glow: '#FF9E2C', ink: '#2B180B' },
        nordic_ash: { wood: '#D4B68C', woodDark: '#9A7852', metal: '#B8C4D0', rubber: '#3A414A', cushion: '#2F6FD6', strap: '#6E4726', glow: '#FFF2A6', ink: '#5C452B' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;

    const L = strictLayout({
        S,
        seatH: seatHeight * S,
        seatThick: 0.048 * S,
        dishDepth: 0.008 * S,
        rSeat: 0.185 * S,
        rHub: 0.132 * S,
        hubH: 0.036 * S,
        rLegTop: 0.104 * S,
        rLegBot: 0.172 * S,
        rLegMax: 0.022 * S,
        rLegFoot: 0.015 * S,
        cushionH: 0.028 * S,
        rCushion: 0.168 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const ySeatBot = L.seatH - L.seatThick;
    const yLegTop = ySeatBot + 0.006 * S;
    const legLen = Math.hypot(L.rLegBot - L.rLegTop, yLegTop);
    const evalSeatTopY = (r) => {
        const u = Math.min(1, r / (L.rSeat * 0.80));
        return L.seatH - L.dishDepth * (1 - u * u);
    };

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_stool_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_stool_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matCushion = makeMat('mat_stool_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
    });
    const matStrap = makeMat('mat_stool_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_stool_brand_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.ink;
        ctx.font = `700 ${Math.round(w * 0.13)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WORKSHOP', cx, cy - w * 0.07, w * 0.62);
        ctx.font = `600 ${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillText('EST. 1984', cx, cy + w * 0.09, w * 0.54);
    }, { size: 256, clipCircle: true, transparent: true, alphaTest: 0.08, roughness: 0.72, metalness: 0.02 });

    const matPlateDecal = makeCanvasDecal('mat_stool_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1F14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = `700 ${Math.round(h * 0.36)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO. 04-A', w * 0.5, h * 0.52, w * 0.76);
    }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_wood_dark) matByName.mat_stool_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stool_metal) matByName.mat_stool_metal.color.set(p.metal);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_cushion) matByName.mat_stool_cushion.color.set(p.cushion);
        if (matByName.mat_stool_strap) matByName.mat_stool_strap.color.set(p.strap);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_stool_glow, p.glow, 0.15);
            setNightEmissive(matByName.mat_stool_glow, p.glow, 1.45);
        }
    });

    const seatProfile = [
        [0, ySeatBot],
        [L.rSeat * 0.76, ySeatBot],
        [L.rSeat * 0.90, ySeatBot + 0.006 * S],
        [L.rSeat * 0.985, ySeatBot + 0.018 * S],
        [L.rSeat, ySeatBot + 0.030 * S],
        [L.rSeat * 0.97, L.seatH - 0.004 * S],
        [L.rSeat * 0.88, L.seatH],
        [L.rSeat * 0.72, evalSeatTopY(L.rSeat * 0.72)],
        [L.rSeat * 0.44, evalSeatTopY(L.rSeat * 0.44)],
        [L.rSeat * 0.20, evalSeatTopY(L.rSeat * 0.20)],
        [0, evalSeatTopY(0)]
    ];
    const seatMesh = markNamedPart(makeMesh('stool_seat_top', makeLatheProfile(seatProfile, 24), matWood));
    animGroup.add(seatMesh);

    const rimPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        rimPts.push([Math.cos(a) * (L.rSeat - 0.001 * S), ySeatBot + 0.023 * S, Math.sin(a) * (L.rSeat - 0.001 * S)]);
    }
    const rimBand = makeMesh('stool_seat_rim_band', makeTaperedTube(rimPts, 0.0045 * S, 24, 8, { closed: true }), matWoodDark);
    animGroup.add(rimBand);

    const hubProfile = [
        [0, ySeatBot - L.hubH + 0.006 * S],
        [L.rHub * 0.86, ySeatBot - L.hubH + 0.006 * S],
        [L.rHub, ySeatBot - L.hubH + 0.016 * S],
        [L.rHub, ySeatBot + 0.008 * S],
        [0, ySeatBot + 0.008 * S]
    ];
    const hubMesh = markNamedPart(makeMesh('stool_subframe_hub', makeLatheProfile(hubProfile, 20), matWoodDark));
    animGroup.add(hubMesh);

    const cleatY = ySeatBot - L.hubH * 0.46;
    const cleatA = makeMesh('stool_under_cleat_a', makeRoundedBox(L.rSeat * 1.48, 0.022 * S, 0.036 * S, 0.006 * S, 1, L.smooth), matWoodDark);
    cleatA.position.set(0, cleatY, 0);
    const cleatB = makeMesh('stool_under_cleat_b', makeRoundedBox(0.036 * S, 0.022 * S, L.rSeat * 1.48, 0.006 * S, 1, L.smooth), matWoodDark);
    cleatB.position.set(0, cleatY - 0.007 * S, 0);
    const centerBoss = makeMesh('stool_center_boss', makeLatheProfile([
        [0, cleatY - 0.024 * S], [0.026 * S, cleatY - 0.024 * S], [0.032 * S, cleatY - 0.012 * S], [0.032 * S, cleatY + 0.004 * S], [0, cleatY + 0.004 * S]
    ], 12), matMetal);
    animGroup.add(cleatA, cleatB, centerBoss);

    const tagW = 0.068 * S, tagH = 0.024 * S, tagD = 0.008 * S;
    const rearTag = markNamedPart(makeMesh('stool_rear_tag', bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.5)), matMetal));
    rearTag.position.set(0, ySeatBot - L.hubH * 0.38, -L.rHub - 0.001 * S);
    animGroup.add(rearTag);
    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`stool_rear_rivet_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.0038 * S, 6, 5), matMetal);
        rivet.position.set(sgn * (tagW * 0.36), ySeatBot - L.hubH * 0.38, -L.rHub - tagD * 0.55);
        animGroup.add(rivet);
    }
    const glowPip = makeMesh('stool_rear_glow_pip', new THREE.SphereGeometry(0.0046 * S, 8, 6), matGlow, false);
    glowPip.position.set(0, ySeatBot - L.hubH * 0.38 + tagH * 0.44, -L.rHub - tagD * 0.45);
    animGroup.add(glowPip);
    mountSurfaceDecal('stool_rear_plate_decal', rearTag, matPlateDecal, [tagW * 0.72, tagH * 0.72], {
        face: '-z', surfaceOffset: 0.0025, conformToSurface: false
    });

    const legGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rLegFoot, 0.006 * S],
        [L.rLegFoot * 1.12, legLen * 0.14],
        [L.rLegMax * 0.88, legLen * 0.34],
        [L.rLegMax * 1.04, legLen * 0.56],
        [L.rLegMax * 0.92, legLen * 0.74],
        [L.rLegMax * 1.06, legLen * 0.90],
        [L.rLegMax * 0.98, legLen],
        [0, legLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0.006 * S],
        [L.rLegFoot + 0.0022 * S, 0.006 * S],
        [L.rLegFoot * 1.12 + 0.0022 * S, 0.056 * S],
        [L.rLegFoot * 1.06, 0.062 * S],
        [0, 0.062 * S]
    ], 12);
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rLegFoot * 0.75, 0.0015 * S],
        [L.rLegFoot + 0.0018 * S, 0.006 * S],
        [L.rLegFoot + 0.0018 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 10);
    const tenonGeo = makeLatheProfile([
        [0, -0.010 * S],
        [0.014 * S, -0.010 * S],
        [0.014 * S, 0.001 * S],
        [0.010 * S, 0.003 * S],
        [0, 0.0036 * S]
    ], 10);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, L.smooth));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.005 * S, 1, 2.5));
    const boltGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.008 * S], [0.004 * S, 0.011 * S], [0, 0.011 * S]
    ], 6);

    const upVec = new THREE.Vector3(0, 1, 0);
    const angleOffset = legCount === 4 ? Math.PI * 0.25 : -Math.PI * 0.5;
    const legAnchors = [];

    for (let i = 0; i < legCount; i++) {
        const ang = angleOffset + (i / legCount) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pBot = new THREE.Vector3(L.rLegBot * ca, 0, L.rLegBot * sa);
        const pTop = new THREE.Vector3(L.rLegTop * ca, yLegTop, L.rLegTop * sa);
        const dir = new THREE.Vector3().subVectors(pTop, pBot).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

        const legMesh = markNamedPart(makeMesh(`stool_leg_${i + 1}`, legGeo, matWood));
        legMesh.position.copy(pBot);
        legMesh.quaternion.copy(quat);
        const ferMesh = makeMesh(`stool_ferrule_${i + 1}`, ferruleGeo, matMetal);
        ferMesh.position.copy(pBot);
        ferMesh.quaternion.copy(quat);
        const padMesh = makeMesh(`stool_foot_pad_${i + 1}`, padGeo, matRubber);
        padMesh.position.copy(pBot);
        padMesh.quaternion.copy(quat);

        const gusset = makeMesh(`stool_gusset_${i + 1}`, gussetGeo, matWoodDark);
        gusset.position.set(L.rLegTop * 0.94 * ca, ySeatBot - L.hubH * 0.52, L.rLegTop * 0.94 * sa);
        gusset.rotation.y = -ang + Math.PI * 0.5;

        const tenonY = evalSeatTopY(L.rLegTop);
        const tenon = makeMesh(`stool_tenon_plug_${i + 1}`, tenonGeo, matWoodDark);
        tenon.position.set(L.rLegTop * ca, tenonY, L.rLegTop * sa);
        tenon.rotation.set((rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.04);

        animGroup.add(legMesh, ferMesh, padMesh, gusset, tenon);
        legAnchors.push({ ang, ca, sa, pBot, pTop });
    }

    const uStretcher = hasFootRing ? 0.50 : 0.36;
    const pegGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < legCount; i++) {
        const a = legAnchors[i];
        const b = legAnchors[(i + 1) % legCount];
        const ptA = [
            a.pBot.x + (a.pTop.x - a.pBot.x) * uStretcher,
            a.pBot.y + (a.pTop.y - a.pBot.y) * uStretcher,
            a.pBot.z + (a.pTop.z - a.pBot.z) * uStretcher
        ];
        const ptB = [
            b.pBot.x + (b.pTop.x - b.pBot.x) * uStretcher,
            b.pBot.y + (b.pTop.y - b.pBot.y) * uStretcher,
            b.pBot.z + (b.pTop.z - b.pBot.z) * uStretcher
        ];
        makeStrutBetween(`stool_stretcher_${i + 1}`, ptA, ptB, [0.0105 * S, 0.0105 * S], matWoodDark, {
            parent: animGroup, embed: 0.014 * S, radialSeg: 8
        });
        const peg = makeMesh(`stool_stretcher_peg_${i + 1}`, pegGeo, matMetal);
        const rOut = Math.hypot(ptA[0], ptA[2]) + 0.018 * S;
        peg.position.set(a.ca * rOut, ptA[1], a.sa * rOut);
        animGroup.add(peg);
    }

    if (hasFootRing) {
        const uRing = 0.27;
        const yRing = yLegTop * uRing;
        const rAtRing = L.rLegBot + (L.rLegTop - L.rLegBot) * uRing;
        const rRing = rAtRing + 0.022 * S;
        const ringPts = [];
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, yRing, Math.sin(a) * rRing]);
        }
        const footRing = markNamedPart(makeMesh('stool_foot_ring', makeTaperedTube(ringPts, 0.0095 * S, 28, 10, { closed: true }), matMetal));
        animGroup.add(footRing);

        for (let i = 0; i < legCount; i++) {
            const a = legAnchors[i];
            const rMid = (rAtRing + rRing) * 0.5;
            const clampMesh = makeMesh(`stool_ring_clamp_${i + 1}`, clampGeo, matMetal);
            clampMesh.position.set(a.ca * rMid, yRing, a.sa * rMid);
            clampMesh.rotation.y = -a.ang + Math.PI * 0.5;
            const boltMesh = makeMesh(`stool_ring_bolt_${i + 1}`, boltGeo, matMetal);
            boltMesh.position.set(a.ca * (rRing + 0.008 * S), yRing, a.sa * (rRing + 0.008 * S));
            boltMesh.rotation.set(0, -a.ang + Math.PI * 0.5, 0);
            boltMesh.rotateX(Math.PI * 0.5);
            animGroup.add(clampMesh, boltMesh);
        }
    }

    let seatPointY = evalSeatTopY(0);
    if (hasSeatCushion) {
        const yBase = L.seatH - 0.004 * S;
        const cTop = yBase + L.cushionH;
        const cushionGeo = makeLatheProfile([
            [0, yBase],
            [L.rCushion * 0.92, yBase],
            [L.rCushion, yBase + L.cushionH * 0.35],
            [L.rCushion * 0.96, yBase + L.cushionH * 0.78],
            [L.rCushion * 0.80, cTop],
            [L.rCushion * 0.42, cTop - 0.002 * S],
            [0, cTop - 0.005 * S]
        ], 24);
        const cushionMesh = markNamedPart(makeMesh('stool_cushion_pad', cushionGeo, matCushion));
        animGroup.add(cushionMesh);

        const weltPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            weltPts.push([Math.cos(a) * (L.rCushion * 0.96), yBase + L.cushionH * 0.76, Math.sin(a) * (L.rCushion * 0.96)]);
        }
        const piping = makeMesh('stool_cushion_piping', makeTaperedTube(weltPts, 0.0045 * S, 24, 8, { closed: true }), matStrap);
        const button = makeMesh('stool_cushion_button', makeLatheProfile([
            [0, cTop - 0.007 * S], [0.015 * S, cTop - 0.006 * S], [0.014 * S, cTop - 0.001 * S], [0, cTop + 0.001 * S]
        ], 12), matMetal);
        animGroup.add(piping, button);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`stool_cushion_strap_${tag}`, makeRoundedBox(0.016 * S, L.seatThick + 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.5), matStrap);
            strap.position.set(sgn * (L.rSeat - 0.004 * S), ySeatBot + L.seatThick * 0.5 + 0.006 * S, 0);
            const buckle = makeMesh(`stool_cushion_buckle_${tag}`, makeRoundedBox(0.010 * S, 0.018 * S, 0.026 * S, 0.003 * S, 1, 2.5), matMetal);
            buckle.position.set(sgn * (L.rSeat + 0.003 * S), ySeatBot + L.seatThick * 0.45, 0);
            animGroup.add(strap, buckle);
        }
        seatPointY = cTop - 0.004 * S;
    } else {
        mountSurfaceDecal('stool_brand_decal', seatMesh, matBrandDecal, [0.115 * S, 0.115 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    legGeo.dispose(); ferruleGeo.dispose(); padGeo.dispose(); tenonGeo.dispose();
    gussetGeo.dispose(); clampGeo.dispose(); boltGeo.dispose(); pegGeo.dispose();

    addSocket('seat_point', animGroup, [0, seatPointY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, seatPointY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}