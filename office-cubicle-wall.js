// Asset: office_cubicle_wall | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modular acoustic office cubicle partition with power raceway, rear acoustic slats, optional frosted glass transom, and ergonomic tool rail.

export const meta = {
    id: 'office_cubicle_wall',
    name: 'Office Cubicle Wall',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['office_partition', 'acoustic_panel', 'wall_mount_surface', 'power_raceway'],
    sceneTags: ['office', 'cubicle', 'partition', 'wall', 'furniture', 'acoustic', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_felt', options: ['slate_felt', 'sage_birch', 'navy_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        hasGlassTransom: { type: 'boolean', group: 'structure', default: true },
        hasOrganizerRail: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Modern Slate Partition', values: { colorway: 'slate_felt', accentColor: '', widthSpan: 1.50, hasGlassTransom: true, hasOrganizerRail: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Acoustic Divider', values: { colorway: 'sage_birch', accentColor: '', widthSpan: 1.20, hasGlassTransom: false, hasOrganizerRail: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Executive Wide Privacy Wall', values: { colorway: 'navy_steel', accentColor: '', widthSpan: 1.80, hasGlassTransom: true, hasOrganizerRail: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Overtime Task Strip', values: { colorway: 'slate_felt', accentColor: '#00E5FF', widthSpan: 1.65, hasGlassTransom: true, hasOrganizerRail: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low Collaborative Wall', values: { colorway: 'sage_birch', accentColor: '#FF9E2C', widthSpan: 1.50, hasGlassTransom: false, hasOrganizerRail: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['office_workstation_desk', 'ergonomic_mesh_chair', 'office_filing_pedestal', 'office_monitor_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_felt', 'sage_birch', 'navy_steel'], 'slate_felt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const hasGlassTransom = options.hasGlassTransom !== undefined ? Boolean(options.hasGlassTransom) : true;
    const hasOrganizerRail = options.hasOrganizerRail !== undefined ? Boolean(options.hasOrganizerRail) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassTransom, hasOrganizerRail, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_felt: {
            felt: '#64707E', feltInner: '#738090', frame: '#B8C4D0', base: '#343B44',
            wood: '#B68652', hardware: '#D4A24C', glass: '#CBE8F6', glow: '#00E5FF',
            pinA: '#E85D5D', pinB: '#4DA6FF', cup: '#3A414A'
        },
        sage_birch: {
            felt: '#6E8578', feltInner: '#7D9688', frame: '#C9D0D6', base: '#414952',
            wood: '#D2AE7E', hardware: '#C49A52', glass: '#D8EFE8', glow: '#FF9E2C',
            pinA: '#F29F3D', pinB: '#56A846', cup: '#5A6D63'
        },
        navy_steel: {
            felt: '#3E516B', feltInner: '#4C6280', frame: '#AEB8C4', base: '#282E36',
            wood: '#8A5C36', hardware: '#D4A24C', glass: '#B8DCF0', glow: '#00E5FF',
            pinA: '#FF6B6B', pinB: '#FFD166', cup: '#2E3A4A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_felt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalW = widthSpan * S;
    const postW = 0.064 * S;
    const postD = 0.088 * S;
    const innerW = totalW - postW * 2;
    const panelD = 0.068 * S;
    const glideH = 0.036 * S;
    const footH = 0.034 * S;
    const footY = glideH + footH * 0.5;
    const racewayBotY = glideH + 0.016 * S;
    const racewayH = 0.165 * S;
    const racewayTopY = racewayBotY + racewayH;
    const feltBotY = racewayTopY + 0.014 * S;
    const feltH = 0.96 * S;
    const feltTopY = feltBotY + feltH;
    const midRailH = 0.044 * S;
    const midRailCenterY = feltTopY + midRailH * 0.5;
    const transomH = hasGlassTransom ? 0.32 * S : 0;
    const topCapH = 0.036 * S;
    const totalH = hasGlassTransom ? (feltTopY + midRailH + transomH + topCapH) : (feltTopY + midRailH + 0.012 * S);
    const railY = feltBotY + feltH * 0.72;
    const slatCount = Math.max(5, Math.round(innerW / (0.21 * S)));

    const L = strictLayout({
        S, totalW, postW, postD, innerW, panelD,
        glideH, footH, footY, footD: 0.44 * S, footW: 0.072 * S,
        racewayBotY, racewayH, racewayTopY,
        feltBotY, feltH, feltTopY,
        midRailH, midRailCenterY, transomH, topCapH, totalH,
        railY, slatCount,
        hasGlassTransom, hasOrganizerRail,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matFelt = makeMat('mat_felt_panel', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matFeltInner = makeMat('mat_felt_tackboard', 'cloth_accent', {
        color: pal.feltInner, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matFrame = makeMat('mat_frame_alu', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_base_dark', 'secondary_trim', {
        color: pal.base, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_wood_trim', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCup = makeMat('mat_organizer_cup', 'primary_surface', {
        color: pal.cup, roughness: 0.42, metalness: 0.14
    });
    const matPinA = makeMat('mat_pin_a', 'primary_surface', {
        color: pal.pinA, roughness: 0.34, metalness: 0.06
    });
    const matPinB = makeMat('mat_pin_b', 'primary_surface', {
        color: pal.pinB, roughness: 0.34, metalness: 0.06
    });
    const matPaper = makeMat('mat_memo_paper', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.86, metalness: 0.0
    });
    const matGlass = makeMat('mat_transom_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matLed = makeMat('mat_led_strip', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matOutletDecal = makeCanvasDecal('decal_power_outlet', (ctx, w, h) => {
        ctx.fillStyle = '#E8EDF2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BA6B2';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const drawSocket = (cx) => {
            ctx.fillStyle = '#2B313A';
            ctx.fillRect(cx - 24, h * 0.26, 12, 34);
            ctx.fillRect(cx + 12, h * 0.26, 12, 34);
            ctx.beginPath();
            ctx.arc(cx, h * 0.68, 11, 0, Math.PI * 2);
            ctx.fill();
        };
        drawSocket(w * 0.28);
        drawSocket(w * 0.56);
        ctx.fillStyle = '#3A4654';
        ctx.fillRect(w * 0.74, h * 0.24, 34, 30);
        ctx.fillRect(w * 0.74, h * 0.58, 34, 30);
        ctx.fillStyle = '#2E8B57';
        ctx.fillRect(w * 0.77, h * 0.29, 28, 18);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(w * 0.77, h * 0.63, 28, 18);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05, transparent: false });

    const matBoardDecal = makeCanvasDecal('decal_sprint_board', (ctx, w, h) => {
        ctx.fillStyle = '#F7F9FC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE4EE';
        ctx.lineWidth = 2;
        for (let x = 32; x < w; x += 32) {
            ctx.beginPath(); ctx.moveTo(x, 42); ctx.lineTo(x, h - 14); ctx.stroke();
        }
        for (let y = 64; y < h; y += 32) {
            ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke();
        }
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(14, 12, w - 28, 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SPRINT BOARD · Q4', 24, 32, w - 48);

        const cols = [
            { x: 24, title: 'TODO', color: '#FFDF73', c2: '#FFD166' },
            { x: 184, title: 'DOING', color: '#8ED8F8', c2: '#64C4F0' },
            { x: 344, title: 'DONE', color: '#9BE3A8', c2: '#7CD48C' }
        ];
        ctx.font = 'bold 14px sans-serif';
        for (const col of cols) {
            ctx.fillStyle = '#4A5568';
            ctx.fillText(col.title, col.x + 4, 62, 130);
            ctx.fillStyle = col.color;
            ctx.fillRect(col.x, 74, 132, 66);
            ctx.fillStyle = '#3A414A';
            ctx.fillRect(col.x + 12, 92, 92, 6);
            ctx.fillRect(col.x + 12, 108, 72, 6);
            ctx.fillStyle = col.c2;
            ctx.fillRect(col.x + 8, 154, 124, 64);
            ctx.fillStyle = '#3A414A';
            ctx.fillRect(col.x + 20, 172, 84, 6);
            ctx.fillRect(col.x + 20, 188, 60, 6);
        }
    }, { width: 512, height: 256, roughness: 0.24, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_felt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_felt_panel) matByName.mat_felt_panel.color.set(p.felt);
        if (matByName.mat_felt_tackboard) matByName.mat_felt_tackboard.color.set(p.feltInner);
        if (matByName.mat_frame_alu) matByName.mat_frame_alu.color.set(p.frame);
        if (matByName.mat_base_dark) matByName.mat_base_dark.color.set(p.base);
        if (matByName.mat_wood_trim) matByName.mat_wood_trim.color.set(p.wood);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.hardware);
        if (matByName.mat_organizer_cup) matByName.mat_organizer_cup.color.set(p.cup);
        if (matByName.mat_pin_a) matByName.mat_pin_a.color.set(p.pinA);
        if (matByName.mat_pin_b) matByName.mat_pin_b.color.set(p.pinB);
        if (matByName.mat_transom_glass) matByName.mat_transom_glass.color.set(p.glass);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(g);
            setDayEmissive(matByName.mat_led_strip, g, 0.22);
            setNightEmissive(matByName.mat_led_strip, g, 1.55);
        }
    });

    // 1. Stabilizer T-Feet & Leveling Glides (Seated on y = 0)
    const rGlideFoot = 0.022 * S;
    const glideGeo = makeLatheProfile([
        [0, 0], [rGlideFoot, 0], [rGlideFoot, 0.012 * S],
        [0.011 * S, 0.016 * S], [0.011 * S, L.glideH + 0.012 * S], [0, L.glideH + 0.012 * S]
    ], 12);
    const postX = L.totalW * 0.5 - L.postW * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postX;
        const footBeam = markNamedPart(makeMesh(
            `cubicle_foot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.010 * S, 2, L.smoothness)),
            matBase
        ));
        footBeam.position.set(px, L.footY, 0);
        animGroup.add(footBeam);

        const footGusset = makeMesh(
            `cubicle_foot_gusset_${tag}`,
            makeRoundedBox(L.postW * 0.88, 0.042 * S, L.postD + 0.055 * S, 0.008 * S, 2, L.smoothness),
            matFrame
        );
        footGusset.position.set(px, L.footY + L.footH * 0.5 + 0.012 * S, 0);
        animGroup.add(footGusset);

        for (const sz of [-1, 1]) {
            const gTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const glide = makeMesh(`cubicle_glide_${gTag}`, glideGeo, matHardware);
            glide.position.set(px, 0, sz * (L.footD * 0.5 - 0.045 * S));
            animGroup.add(glide);
        }
    }
    glideGeo.dispose();

    // 2. Vertical Extruded Aluminum End Posts & Caps
    const postBotY = L.footY;
    const postH = L.totalH - postBotY - 0.010 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * postX;
        const post = markNamedPart(makeMesh(
            `cubicle_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.010 * S, 2, L.smoothness)),
            matFrame
        ));
        post.position.set(px, postBotY + postH * 0.5, 0);
        animGroup.add(post);

        const postCap = makeMesh(
            `cubicle_post_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.006 * S, 0.018 * S, L.postD + 0.006 * S, 0.006 * S, 2, L.smoothness)),
            matBase
        );
        postCap.position.set(px, L.totalH - 0.009 * S, 0);
        animGroup.add(postCap);

        const slotStripF = makeMesh(
            `cubicle_slot_f_${tag}`,
            makeRoundedBox(0.012 * S, L.feltH * 0.92, 0.008 * S, 0.002 * S, 1, 2.4),
            matBase
        );
        slotStripF.position.set(px - sgn * (L.postW * 0.16), L.feltBotY + L.feltH * 0.5, L.postD * 0.5 + 0.002 * S);
        animGroup.add(slotStripF);
    }

    // 3. Lower Power & Data Raceway Skirt (Front Outlets + Rear Cable Hatch)
    const racewayCenterY = L.racewayBotY + L.racewayH * 0.5;
    const racewayCore = markNamedPart(makeMesh(
        'cubicle_power_raceway',
        makeRoundedBox(L.innerW + 0.024 * S, L.racewayH, L.panelD + 0.012 * S, 0.008 * S, 2, L.smoothness),
        matBase
    ));
    racewayCore.position.set(0, racewayCenterY, 0);
    animGroup.add(racewayCore);

    const racewayTrim = makeMesh(
        'cubicle_raceway_trim',
        makeRoundedBox(L.innerW + 0.016 * S, 0.018 * S, L.panelD + 0.022 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    racewayTrim.position.set(0, L.racewayTopY + 0.006 * S, 0);
    animGroup.add(racewayTrim);

    const outletBayW = 0.24 * S;
    const outletBayH = 0.095 * S;
    const outletBayD = 0.020 * S;
    const outletBay = markNamedPart(makeMesh(
        'cubicle_outlet_bay',
        makeRecessedPanel(outletBayW, outletBayH, outletBayD, 0.014 * S, 0.008 * S, 0.004 * S),
        matFrame
    ));
    outletBay.position.set(-L.innerW * 0.24, racewayCenterY, (L.panelD + 0.012 * S) * 0.5 + outletBayD * 0.5 - 0.004 * S);
    animGroup.add(outletBay);

    mountSurfaceDecal('cubicle_outlet_faceplate', outletBay, matOutletDecal, [outletBayW - 0.032 * S, outletBayH - 0.030 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.003 * S
    });

    const powerLed = makeMesh(
        'cubicle_power_led',
        makeRoundedBox(0.028 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.5),
        matLed, false
    );
    powerLed.position.set(-L.innerW * 0.24 + outletBayW * 0.5 + 0.030 * S, racewayCenterY, (L.panelD + 0.012 * S) * 0.5 + 0.004 * S);
    animGroup.add(powerLed);

    // Rear (-Z) Cable Access Cover Plate & Pass-Through Grommet
    const rearHatchW = L.innerW * 0.46;
    const rearHatchH = L.racewayH * 0.66;
    const rearHatch = markNamedPart(makeMesh(
        'cubicle_rear_cable_hatch',
        makeRecessedPanel(rearHatchW, rearHatchH, 0.018 * S, 0.014 * S, 0.008 * S, 0.004 * S),
        matFrame
    ));
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, racewayCenterY, -((L.panelD + 0.012 * S) * 0.5 + 0.005 * S));
    animGroup.add(rearHatch);

    for (const sx of [-1, 1]) {
        const latch = makeMesh(
            `cubicle_rear_latch_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matHardware
        );
        latch.position.set(sx * (rearHatchW * 0.36), racewayCenterY + rearHatchH * 0.34, -((L.panelD + 0.012 * S) * 0.5 + 0.013 * S));
        animGroup.add(latch);
    }

    const rGrommet = 0.024 * S;
    const grommetGeo = makeLatheProfile([
        [0, 0], [rGrommet, 0], [rGrommet, 0.012 * S], [rGrommet * 0.65, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const rearGrommet = makeMesh('cubicle_rear_grommet', grommetGeo, matBase);
    rearGrommet.rotation.x = -Math.PI * 0.5;
    rearGrommet.position.set(L.innerW * 0.34, racewayCenterY, -((L.panelD + 0.012 * S) * 0.5 - 0.002 * S));
    animGroup.add(rearGrommet);
    grommetGeo.dispose();

    // 4. Main Acoustic Felt Core & Front Recessed Tackboard Bay
    const feltCenterY = L.feltBotY + L.feltH * 0.5;
    const feltCore = markNamedPart(makeMesh(
        'cubicle_felt_core',
        makeRoundedBox(L.innerW + 0.020 * S, L.feltH, L.panelD, 0.010 * S, 2, L.smoothness),
        matFelt
    ));
    feltCore.position.set(0, feltCenterY, 0);
    animGroup.add(feltCore);

    const frontBayW = L.innerW - 0.056 * S;
    const frontBayH = L.feltH - 0.064 * S;
    const frontBayD = 0.022 * S;
    const frontTackBay = markNamedPart(makeMesh(
        'cubicle_front_tackboard',
        makeRecessedPanel(frontBayW, frontBayH, frontBayD, 0.024 * S, 0.012 * S, 0.006 * S),
        matFeltInner
    ));
    frontTackBay.position.set(0, feltCenterY, L.panelD * 0.5 + frontBayD * 0.5 - 0.008 * S);
    animGroup.add(frontTackBay);

    // 5. Rear (-Z) Architectural Acoustic Slat Paneling (Back-3/4 Polish)
    const slatW = 0.044 * S;
    const slatD = 0.020 * S;
    const slatH = L.feltH - 0.072 * S;
    const slatSpanW = L.innerW - 0.14 * S;
    const rearSlatZ = -(L.panelD * 0.5 + slatD * 0.5 - 0.005 * S);
    for (let i = 0; i < L.slatCount; i++) {
        const u = L.slatCount > 1 ? (i / (L.slatCount - 1) - 0.5) : 0;
        const slat = makeMesh(
            `cubicle_rear_slat_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(slatW, slatH, slatD, 0.006 * S, 1, 2.4)),
            matWood
        );
        slat.position.set(u * slatSpanW, feltCenterY, rearSlatZ);
        animGroup.add(slat);
    }
    for (const sy of [-1, 1]) {
        const rearTrim = makeMesh(
            `cubicle_rear_trim_${sy > 0 ? 'top' : 'bot'}`,
            makeRoundedBox(L.innerW - 0.04 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matFrame
        );
        rearTrim.position.set(0, feltCenterY + sy * (L.feltH * 0.5 - 0.026 * S), -(L.panelD * 0.5 + 0.006 * S));
        animGroup.add(rearTrim);
    }

    // 6. Mid-Rail / Crown Transom Bar
    const midRail = markNamedPart(makeMesh(
        'cubicle_mid_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, L.midRailH, L.postD - 0.006 * S, 0.009 * S, 2, L.smoothness)),
        matFrame
    ));
    midRail.position.set(0, L.midRailCenterY, 0);
    animGroup.add(midRail);

    // 7. Optional Frosted Glass Transom Bay (hasGlassTransom)
    if (L.hasGlassTransom) {
        const glassCenterY = L.feltTopY + L.midRailH + L.transomH * 0.5;
        const glassPane = markNamedPart(makeMesh(
            'cubicle_transom_glass',
            makeRoundedBox(L.innerW - 0.016 * S, L.transomH - 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6),
            matGlass, false
        ));
        glassPane.position.set(0, glassCenterY, 0);
        animGroup.add(glassPane);

        const topCrown = markNamedPart(makeMesh(
            'cubicle_top_crown_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.024 * S, L.topCapH, L.postD - 0.008 * S, 0.009 * S, 2, L.smoothness)),
            matWood
        ));
        topCrown.position.set(0, L.totalH - L.topCapH * 0.5 - 0.004 * S, 0);
        animGroup.add(topCrown);

        const clampXs = [-L.innerW * 0.34, L.innerW * 0.34];
        for (const [ci, cx] of clampXs.entries()) {
            const botClamp = makeMesh(
                `cubicle_glass_clamp_bot_${ci + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5)),
                matHardware
            );
            botClamp.position.set(cx, L.feltTopY + L.midRailH + 0.012 * S, 0);
            const topClamp = makeMesh(
                `cubicle_glass_clamp_top_${ci + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.5)),
                matHardware
            );
            topClamp.position.set(cx, L.feltTopY + L.midRailH + L.transomH - 0.012 * S, 0);
            animGroup.add(botClamp, topClamp);
        }
    } else {
        const crownInlay = makeMesh(
            'cubicle_crown_wood_inlay',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.02 * S, 0.018 * S, L.postD - 0.022 * S, 0.006 * S, 2, L.smoothness)),
            matWood
        );
        crownInlay.position.set(0, L.midRailCenterY + L.midRailH * 0.5 + 0.005 * S, 0);
        animGroup.add(crownInlay);
    }

    // 8. Optional Front Ergonomic Tool Rail, Sprint Whiteboard & Hanging Organizer Tray
    const frontSurfaceZ = L.panelD * 0.5 + frontBayD - 0.008 * S;
    let trayPos = [L.innerW * 0.24, L.railY - 0.04 * S, frontSurfaceZ + 0.08 * S];

    if (L.hasOrganizerRail) {
        const toolRail = markNamedPart(makeMesh(
            'cubicle_tool_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.032 * S, 0.044 * S, 0.026 * S, 0.007 * S, 2, L.smoothness)),
            matFrame
        ));
        toolRail.position.set(0, L.railY, frontSurfaceZ + 0.010 * S);
        animGroup.add(toolRail);

        const taskLed = markNamedPart(makeMesh(
            'cubicle_under_rail_led',
            makeRoundedBox(L.innerW * 0.62, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4),
            matLed, false
        ));
        taskLed.position.set(0, L.railY - 0.024 * S, frontSurfaceZ + 0.010 * S);
        animGroup.add(taskLed);

        // Magnetic Sprint Whiteboard on Left Side (strictly proud of tackboard)
        const boardW = Math.min(0.50 * S, L.innerW * 0.40);
        const boardH = 0.26 * S;
        const boardD = 0.018 * S;
        const boardX = -L.innerW * 0.23;
        const boardY = L.railY - 0.22 * S;
        const boardFrame = markNamedPart(makeMesh(
            'cubicle_sprint_board',
            bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.007 * S, 2, L.smoothness)),
            matFrame
        ));
        boardFrame.position.set(boardX, boardY, frontSurfaceZ + boardD * 0.5 + 0.004 * S);
        animGroup.add(boardFrame);

        mountSurfaceDecal('cubicle_sprint_board_face', boardFrame, matBoardDecal, [boardW - 0.028 * S, boardH - 0.028 * S], {
            face: '+z', surfaceOffset: 0.004 * S
        });

        const markerLedge = makeMesh(
            'cubicle_marker_ledge',
            makeRoundedBox(boardW * 0.72, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.5),
            matBase
        );
        markerLedge.position.set(boardX, boardY - boardH * 0.5 - 0.003 * S, frontSurfaceZ + boardD + 0.018 * S);
        animGroup.add(markerLedge);

        const rMarker = 0.007 * S;
        const markerGeo = makeLatheProfile([
            [0, 0], [rMarker, 0], [rMarker, 0.11 * S], [rMarker * 0.6, 0.125 * S], [0, 0.125 * S]
        ], 8);
        for (const [mi, mMat] of [matPinA, matPinB].entries()) {
            const marker = makeMesh(`cubicle_marker_${mi + 1}`, markerGeo, mMat);
            marker.rotation.set(0, 0.04 * (mi === 0 ? 1 : -1), -Math.PI * 0.5);
            marker.position.set(boardX - 0.12 * S + mi * 0.14 * S, boardY - boardH * 0.5 + 0.010 * S, frontSurfaceZ + boardD + 0.024 * S);
            animGroup.add(marker);
        }
        markerGeo.dispose();

        // Hanging Wood & Metal Organizer Tray on Right Side
        const trayW = Math.min(0.42 * S, L.innerW * 0.34);
        const trayH = 0.048 * S;
        const trayD = 0.145 * S;
        const trayX = L.innerW * 0.24;
        const trayY = L.railY - 0.054 * S;
        const trayZ = frontSurfaceZ + 0.020 * S + trayD * 0.5;
        trayPos = [trayX, trayY + trayH * 0.25, trayZ];

        const organizerTray = markNamedPart(makeMesh(
            'cubicle_organizer_tray',
            makeRecessedPanel(trayW, trayH, trayD, 0.014 * S, trayH * 0.62, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        organizerTray.position.set(trayX, trayY, trayZ);
        animGroup.add(organizerTray);

        for (const sx of [-1, 1]) {
            const bracket = makeMesh(
                `cubicle_tray_bracket_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.022 * S, 0.072 * S, 0.036 * S, 0.005 * S, 1, 2.5),
                matHardware
            );
            bracket.position.set(trayX + sx * (trayW * 0.34), L.railY - 0.020 * S, frontSurfaceZ + 0.020 * S);
            animGroup.add(bracket);
        }

        // Pen Cup & Sticky Notes inside Organizer Tray
        const rCup = 0.034 * S;
        const cupH = 0.092 * S;
        const cupGeo = makeLatheProfile([
            [0, 0], [rCup * 0.86, 0], [rCup, cupH], [rCup * 0.84, cupH],
            [rCup * 0.78, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const penCup = markNamedPart(makeMesh('cubicle_pen_cup', cupGeo, matCup));
        penCup.position.set(trayX + trayW * 0.24, trayY - trayH * 0.14, trayZ - 0.004 * S);
        animGroup.add(penCup);
        cupGeo.dispose();

        const rPen = 0.005 * S;
        const penGeo = makeLatheProfile([[0, 0], [rPen, 0], [rPen, 0.135 * S], [0, 0.148 * S]], 6);
        for (const [pi, pMat] of [matHardware, matPinB].entries()) {
            const pen = makeMesh(`cubicle_pen_${pi + 1}`, penGeo, pMat);
            pen.position.set(trayX + trayW * 0.24 + (pi === 0 ? -0.010 * S : 0.011 * S), trayY, trayZ);
            pen.rotation.set(pi === 0 ? 0.14 : -0.10, 0, pi === 0 ? 0.16 : -0.18);
            animGroup.add(pen);
        }
        penGeo.dispose();

        const noteStack = makeMesh(
            'cubicle_sticky_notes',
            makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.004 * S, 1, 2.6),
            matPaper
        );
        noteStack.position.set(trayX - trayW * 0.18, trayY - trayH * 0.04, trayZ + 0.002 * S);
        noteStack.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(noteStack);

        // Pinned Memo Card & Push-Pins (Asymmetric Accent on Lower Right Tackboard)
        const memoX = L.innerW * 0.24;
        const memoY = L.railY - 0.28 * S;
        const memoCard = makeMesh(
            'cubicle_pinned_memo',
            makeRoundedBox(0.16 * S, 0.12 * S, 0.008 * S, 0.002 * S, 1, 2.6),
            matPaper
        );
        memoCard.position.set(memoX, memoY, frontSurfaceZ + 0.004 * S);
        memoCard.rotation.z = 0.055;
        animGroup.add(memoCard);

        const rPin = 0.010 * S;
        const pinGeo = makeLatheProfile([
            [0, 0], [0.004 * S, 0], [0.005 * S, 0.010 * S], [rPin, 0.014 * S], [rPin, 0.020 * S], [0, 0.022 * S]
        ], 10);
        for (const [k, pxOff] of [-0.052 * S, 0.052 * S].entries()) {
            const pin = makeMesh(`cubicle_pushpin_${k + 1}`, pinGeo, k === 0 ? matPinA : matPinB);
            pin.rotation.x = Math.PI * 0.5;
            pin.position.set(memoX + pxOff, memoY + 0.044 * S, frontSurfaceZ + 0.002 * S);
            animGroup.add(pin);
        }
        pinGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-L.totalW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [L.totalW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('wall_mount', animGroup, [0, L.railY, frontSurfaceZ + 0.018 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (L.hasOrganizerRail) {
        addSocket('shelf_slot_1', animGroup, trayPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(animGroup, { name: 'col_cubicle_wall_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}