// Asset: cafe_high_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan cafe bar stool with splayed turned legs, brass footrest ring, swivel seat, and optional curved backrest/cushion.

export const meta = {
    id: 'cafe_high_stool',
    name: 'Cafe High Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'bar_stool', 'swivel_seat'],
    sceneTags: ['cafe', 'stool', 'high_stool', 'bar_stool', 'seating', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_brass', options: ['espresso_brass', 'nordic_oak', 'bistro_bordeaux'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.74, min: 0.62, max: 0.84, step: 0.04 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Bistro Stool', values: { colorway: 'espresso_brass', accentColor: '', seatHeight: 0.74, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Counter Wood Stool', values: { colorway: 'nordic_oak', accentColor: '', seatHeight: 0.62, hasBackrest: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Bordeaux Lounge', values: { colorway: 'bistro_bordeaux', accentColor: '', seatHeight: 0.84, hasBackrest: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Cafe Lounge', values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', seatHeight: 0.78, hasBackrest: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Padded Stool', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', seatHeight: 0.70, hasBackrest: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_round_bistro_table', 'espresso_bar_counter', 'cafe_pendant_lamp', 'cafe_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_brass', 'nordic_oak', 'bistro_bordeaux'], 'espresso_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.62, 0.84, 0.74);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        espresso_brass: { wood: '#5C3A21', upholstery: '#9C5B34', piping: '#D8B27C', brass: '#D4A24C', iron: '#353B44', rubber: '#262A30', glow: '#FF9E2C' },
        nordic_oak: { wood: '#C99E67', upholstery: '#3E5F6E', piping: '#E8DEC8', brass: '#C7A15A', iron: '#444C56', rubber: '#2E3238', glow: '#FFF0A8' },
        bistro_bordeaux: { wood: '#4A2C22', upholstery: '#8F2D3B', piping: '#E2C285', brass: '#D9A74E', iron: '#2C3038', rubber: '#22262C', glow: '#FF8A5B' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatH = seatHeight * S;
    const glideH = 0.016 * S;
    const seatPanH = 0.036 * S;
    const cushionH = hasCushion ? 0.058 * S : 0.0;
    const swivelH = 0.026 * S;
    const apronH = 0.042 * S;
    const seatPanBotY = seatH - cushionH - seatPanH;
    const swivelY = seatPanBotY - swivelH * 0.5;
    const apronY = seatPanBotY - swivelH - apronH * 0.5 + 0.004 * S;

    const L = strictLayout({
        S,
        seatH,
        glideH,
        seatPanH,
        cushionH,
        swivelH,
        apronH,
        seatPanBotY,
        swivelY,
        apronY,
        footrestY: seatH * 0.37,
        stretcherY: apronY - 0.062 * S,
        rFoot: 0.228 * S,
        rTopLeg: 0.142 * S,
        rApron: 0.156 * S,
        rHub: 0.068 * S,
        rSeat: 0.186 * S,
        rCushion: 0.180 * S,
        rFootrestTube: 0.0105 * S,
        rStretcher: 0.010 * S,
        rTack: 0.0065 * S,
        backW: 0.31 * S,
        backH: 0.135 * S,
        backCenterLocalY: seatPanH + cushionH + 0.175 * S,
        seatTopLocalY: seatPanH + cushionH
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matUpholstery = makeMat('mat_stool_upholstery', 'primary_surface', {
        color: pal.upholstery, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_stool_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_stool_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5B869';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.10, w * 0.88, h * 0.80);
        ctx.fillStyle = '#F5DCA8';
        ctx.font = `700 ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFE NO.08', w * 0.5, h * 0.42, w * 0.78);
        ctx.font = `600 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('ROASTERY', w * 0.5, h * 0.72, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_upholstery) matByName.mat_stool_upholstery.color.set(p.upholstery);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.12);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // ---- 1. Splayed Turned Wood Legs, Brass Ferrules & Rubber Floor Glides ----
    const invSqrt2 = Math.SQRT1_2;
    const legStartY = L.glideH * 0.5;
    const legEndY = L.apronY + 0.008 * S;
    const legSpanY = legEndY - legStartY;
    const radialDelta = L.rFoot - L.rTopLeg;
    const legLen = Math.hypot(radialDelta, legSpanY);
    const upVec = new THREE.Vector3(0, 1, 0);

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.0135 * S, 0],
        [0.0155 * S, 0.075 * S],
        [0.0190 * S, legLen * 0.36],
        [0.0215 * S, legLen * 0.72],
        [0.0230 * S, legLen],
        [0, legLen]
    ], 12);

    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0148 * S, 0],
        [0.0168 * S, 0.068 * S],
        [0.0176 * S, 0.076 * S],
        [0.0152 * S, 0.078 * S],
        [0, 0.078 * S]
    ], 12);

    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.0165 * S, 0],
        [0.0175 * S, 0.006 * S],
        [0.0155 * S, L.glideH],
        [0, L.glideH]
    ], 10);

    const tFoot = (L.footrestY - legStartY) / legSpanY;
    const rAtFoot = L.rFoot + (L.rTopLeg - L.rFoot) * tFoot;
    const tStr = (L.stretcherY - legStartY) / legSpanY;
    const rAtStr = L.rFoot + (L.rTopLeg - L.rFoot) * tStr;

    const legSpecs = [
        [1, 1, 'fl'],
        [-1, 1, 'fr'],
        [-1, -1, 'br'],
        [1, -1, 'bl']
    ];
    const strPts = [];

    for (const [sx, sz, tag] of legSpecs) {
        const bx = sx * L.rFoot * invSqrt2;
        const bz = sz * L.rFoot * invSqrt2;
        const tx = sx * L.rTopLeg * invSqrt2;
        const tz = sz * L.rTopLeg * invSqrt2;
        const dir = new THREE.Vector3(tx - bx, legEndY - legStartY, tz - bz).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(upVec, dir);

        const legMesh = markNamedPart(makeMesh(`stool_leg_${tag}`, legGeo, matWood));
        legMesh.position.set(bx, legStartY, bz);
        legMesh.quaternion.copy(q);

        const ferMesh = makeMesh(`stool_ferrule_${tag}`, ferruleGeo, matBrass);
        ferMesh.position.set(bx, legStartY, bz);
        ferMesh.quaternion.copy(q);

        const glideMesh = makeMesh(`stool_glide_${tag}`, glideGeo, matRubber);
        glideMesh.position.set(bx, 0, bz);

        const clampMesh = makeMesh(
            `stool_footrest_clamp_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.044 * S, 0.007 * S, 2, 2.4)),
            matIron
        );
        clampMesh.position.set(sx * (rAtFoot + 0.004 * S) * invSqrt2, L.footrestY, sz * (rAtFoot + 0.004 * S) * invSqrt2);
        clampMesh.rotation.y = Math.atan2(sx, sz);

        animGroup.add(legMesh, ferMesh, glideMesh, clampMesh);
        strPts.push([sx * rAtStr * invSqrt2, L.stretcherY, sz * rAtStr * invSqrt2]);
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // ---- 2. Circular Brass Footrest Ring & Upper Structural Stretcher Frame ----
    const ringPts = [];
    const ringCount = 20;
    const rRing = rAtFoot + 0.011 * S;
    for (let i = 0; i < ringCount; i++) {
        const ang = (i / ringCount) * Math.PI * 2;
        ringPts.push([Math.cos(ang) * rRing, L.footrestY, Math.sin(ang) * rRing]);
    }
    const footrestRing = markNamedPart(makeMesh(
        'stool_footrest_ring',
        makeTaperedTube(ringPts, L.rFootrestTube, 28, 10, { closed: true, normalHint: [0, 1, 0] }),
        matBrass
    ));
    animGroup.add(footrestRing);

    const strNames = ['front', 'right', 'back', 'left'];
    for (let i = 0; i < 4; i++) {
        makeStrutBetween(
            `stool_stretcher_${strNames[i]}`,
            strPts[i],
            strPts[(i + 1) % 4],
            L.rStretcher,
            matIron,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );
    }

    // ---- 3. Under-Seat Hardwood Apron, Swivel Hub, Cafe Bag Hook & Night Halo ----
    const apronGeo = makeLatheProfile([
        [0, -L.apronH * 0.5],
        [L.rApron * 0.88, -L.apronH * 0.5],
        [L.rApron, -L.apronH * 0.15],
        [L.rApron, L.apronH * 0.35],
        [L.rApron * 0.92, L.apronH * 0.5],
        [0, L.apronH * 0.5]
    ], 18);
    const apronMesh = markNamedPart(makeMesh('stool_under_apron', apronGeo, matWood));
    apronMesh.position.set(0, L.apronY, 0);
    apronGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -L.swivelH * 0.65],
        [L.rHub, -L.swivelH * 0.65],
        [L.rHub * 1.06, -L.swivelH * 0.15],
        [L.rHub * 0.82, L.swivelH * 0.15],
        [L.rHub * 0.96, L.swivelH * 0.65],
        [0, L.swivelH * 0.65]
    ], 14);
    const hubMesh = markNamedPart(makeMesh('stool_swivel_plate', hubGeo, matIron));
    hubMesh.position.set(0, L.swivelY, 0);
    hubGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rHub * 0.94, -0.008 * S],
        [L.rHub * 1.02, 0],
        [L.rHub * 0.94, 0.008 * S],
        [0, 0.008 * S]
    ], 14);
    const collarMesh = makeMesh('stool_swivel_collar', collarGeo, matBrass);
    collarMesh.position.set(0, L.swivelY, 0);
    collarGeo.dispose();

    const hookPts = [
        [-L.rApron * 0.72, L.apronY + 0.004 * S, L.rApron * 0.62],
        [-L.rApron * 0.86, L.apronY - 0.020 * S, L.rApron * 0.74],
        [-L.rApron * 0.92, L.apronY - 0.056 * S, L.rApron * 0.80],
        [-L.rApron * 1.04, L.apronY - 0.064 * S, L.rApron * 0.90],
        [-L.rApron * 1.08, L.apronY - 0.044 * S, L.rApron * 0.94]
    ];
    const bagHook = markNamedPart(makeMesh(
        'stool_bag_hook',
        makeTaperedTube(hookPts, [0.008 * S, 0.007 * S, 0.0065 * S, 0.006 * S, 0.0075 * S], 14, 8),
        matBrass
    ));

    const haloPts = [];
    const rHalo = L.rApron * 0.82;
    for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        haloPts.push([Math.cos(ang) * rHalo, L.apronY - L.apronH * 0.48, Math.sin(ang) * rHalo]);
    }
    const nightHalo = makeMesh(
        'stool_night_halo_ring',
        makeTaperedTube(haloPts, 0.0045 * S, 20, 6, { closed: true, normalHint: [0, 1, 0] }),
        matGlow,
        false
    );

    animGroup.add(apronMesh, hubMesh, collarMesh, bagHook, nightHalo);

    // ---- 4. Swivel Seat Assembly (Zeroed Pivot -> Offset Sink) ----
    const seatPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.seatPanBotY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const seatOff = makeOffsetGroup(seatPivot, 'seat_swivel_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const seatPanGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rSeat * 0.84, -0.004 * S],
        [L.rSeat * 0.98, L.seatPanH * 0.25],
        [L.rSeat, L.seatPanH * 0.65],
        [L.rSeat * 0.94, L.seatPanH],
        [L.rSeat * 0.55, L.seatPanH - (hasCushion ? 0.0 : 0.007 * S)],
        [0, L.seatPanH - (hasCushion ? 0.0 : 0.010 * S)]
    ], 24);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', seatPanGeo, matWood));
    seatOff.add(seatPan);
    seatPanGeo.dispose();

    const rearPlaque = markNamedPart(makeMesh(
        'stool_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    rearPlaque.position.set(0, L.seatPanH * 0.48, -L.rSeat + 0.002 * S);
    seatOff.add(rearPlaque);
    mountSurfaceDecal('stool_plaque_decal', rearPlaque, plaqueDecalMat, [0.074 * S, 0.022 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatOff
    });

    if (hasCushion) {
        const cushionGeo = makeLatheProfile([
            [0, L.seatPanH - 0.004 * S],
            [L.rCushion * 0.96, L.seatPanH - 0.004 * S],
            [L.rCushion, L.seatPanH + L.cushionH * 0.32],
            [L.rCushion * 0.95, L.seatPanH + L.cushionH * 0.72],
            [L.rCushion * 0.72, L.seatPanH + L.cushionH * 0.94],
            [L.rCushion * 0.22, L.seatPanH + L.cushionH],
            [0, L.seatPanH + L.cushionH * 0.92]
        ], 24);
        const cushionMesh = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matUpholstery));
        seatOff.add(cushionMesh);
        cushionGeo.dispose();

        const pipePts = [];
        const rPipe = L.rCushion * 0.975;
        for (let i = 0; i < 20; i++) {
            const ang = (i / 20) * Math.PI * 2;
            pipePts.push([Math.cos(ang) * rPipe, L.seatPanH + L.cushionH * 0.72, Math.sin(ang) * rPipe]);
        }
        const pipingMesh = makeMesh(
            'stool_cushion_piping',
            makeTaperedTube(pipePts, 0.0065 * S, 24, 8, { closed: true, normalHint: [0, 1, 0] }),
            matPiping
        );
        seatOff.add(pipingMesh);

        const tuftGeo = makeLatheProfile([
            [0, 0],
            [0.017 * S, 0],
            [0.019 * S, 0.006 * S],
            [0.012 * S, 0.012 * S],
            [0, 0.013 * S]
        ], 12);
        const tuftBtn = makeMesh('stool_cushion_button', tuftGeo, matPiping);
        tuftBtn.position.set(0, L.seatPanH + L.cushionH * 0.89, 0);
        seatOff.add(tuftBtn);
        tuftGeo.dispose();

        const tackGeo = new THREE.SphereGeometry(L.rTack, 8, 6);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const tack = makeMesh(`stool_tack_${i}`, tackGeo, matBrass);
            tack.position.set(
                Math.cos(ang) * (L.rCushion * 0.985),
                L.seatPanH + L.cushionH * 0.16,
                Math.sin(ang) * (L.rCushion * 0.985)
            );
            seatOff.add(tack);
        }
        tackGeo.dispose();
    } else {
        const inlayGeo = makeLatheProfile([
            [0, L.seatPanH - 0.010 * S],
            [L.rSeat * 0.44, L.seatPanH - 0.007 * S],
            [L.rSeat * 0.46, L.seatPanH - 0.002 * S],
            [0, L.seatPanH - 0.004 * S]
        ], 18);
        const inlayMesh = makeMesh('stool_wood_inlay', inlayGeo, matPiping);
        seatOff.add(inlayMesh);
        inlayGeo.dispose();
    }

    // ---- 5. Optional Steam-Bent Bistro Backrest Assembly ----
    if (hasBackrest) {
        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const postPts = [
                [sgn * 0.082 * S, L.seatPanH * 0.25, -L.rSeat * 0.68],
                [sgn * 0.095 * S, L.seatPanH * 0.55, -L.rSeat * 0.96],
                [sgn * 0.106 * S, L.backCenterLocalY - 0.055 * S, -L.rSeat * 1.06],
                [sgn * 0.112 * S, L.backCenterLocalY + 0.025 * S, -L.rSeat * 1.00]
            ];
            const postMesh = markNamedPart(makeMesh(
                `stool_back_post_${tag}`,
                makeTaperedTube(postPts, [0.011 * S, 0.010 * S, 0.0095 * S, 0.009 * S], 14, 8),
                matIron
            ));

            const bracketMesh = makeMesh(
                `stool_back_bracket_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.026 * S, 0.036 * S, 0.006 * S, 2, 2.5)),
                matBrass
            );
            bracketMesh.position.set(sgn * 0.090 * S, L.seatPanH * 0.42, -L.rSeat * 0.90);

            const rivetTop = makeMesh(`stool_back_rivet_top_${tag}`, rivetGeo, matBrass);
            rivetTop.position.set(sgn * 0.108 * S, L.backCenterLocalY + 0.022 * S, -L.rSeat * 0.96 - 0.014 * S);
            const rivetBot = makeMesh(`stool_back_rivet_bot_${tag}`, rivetGeo, matBrass);
            rivetBot.position.set(sgn * 0.105 * S, L.backCenterLocalY - 0.022 * S, -L.rSeat * 0.96 - 0.014 * S);

            seatOff.add(postMesh, bracketMesh, rivetTop, rivetBot);
        }
        rivetGeo.dispose();

        const backWood = markNamedPart(makeMesh(
            'stool_backrest_wood',
            makeCurvedPatch(L.backW, L.backH, 0.024 * S, -1.55, 0.18, { segX: 14, segY: 6, oval: 0.22 }),
            matWood
        ));
        backWood.position.set(0, L.backCenterLocalY, -L.rSeat * 0.94);
        seatOff.add(backWood);

        if (hasCushion) {
            const backPad = markNamedPart(makeMesh(
                'stool_backrest_pad',
                makeCurvedPatch(L.backW * 0.84, L.backH * 0.74, 0.022 * S, -1.55, 0.16, { segX: 12, segY: 6, oval: 0.26 }),
                matUpholstery
            ));
            backPad.position.set(0, L.backCenterLocalY, -L.rSeat * 0.94 + 0.016 * S);
            seatOff.add(backPad);
        }
    }

    // ---- 6. Standard Sockets & Physics Collider ----
    addSocket('seat_point', seatOff, [0, L.seatTopLocalY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('bag_hook_slot', animGroup, [-L.rApron * 1.04, L.apronY - 0.056 * S, L.rApron * 0.90], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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