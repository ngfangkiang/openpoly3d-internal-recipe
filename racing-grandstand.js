// Asset: racing_grandstand | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Grand Prix main grandstand with 6-tier seating bowl, cable-stayed aerodynamic canopy, VIP glass skybox & asymmetric race-control timing tower.
// Hierarchy: anim_root (static_diorama) -> concourse plinth, tiered seating, rear A-frame bents, VIP skybox, canopy & optional broadcast tower / floodlights.

export const meta = {
    id: 'racing_grandstand',
    name: 'Grand Prix Racing Grandstand',
    pack: 'racing_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 15.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'spectator_seating'],
    sceneTags: ['racing', 'grandstand', 'stadium', 'motorsport', 'circuit', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_crimson', options: ['apex_crimson', 'silver_arrow', 'midnight_gt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasBroadcastTower: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Crimson Grandstand', values: { colorway: 'apex_crimson', accentColor: '', canopySpan: 1.0, hasBroadcastTower: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Club Circuit Pavilion', values: { colorway: 'silver_arrow', accentColor: '', canopySpan: 0.85, hasBroadcastTower: false, hasFloodlights: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Championship Arena', values: { colorway: 'apex_crimson', accentColor: '', canopySpan: 1.15, hasBroadcastTower: true, hasFloodlights: true, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Race Circuit', values: { colorway: 'midnight_gt', accentColor: '#00E5FF', canopySpan: 1.05, hasBroadcastTower: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Control Stand', values: { colorway: 'silver_arrow', accentColor: '#FF9E2C', canopySpan: 0.95, hasBroadcastTower: true, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['racing_pit_lane_garage', 'racing_start_finish_gantry', 'racing_gt_supercar', 'racing_curb_straight_track'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addSocketArray,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_crimson', 'silver_arrow', 'midnight_gt'], 'apex_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpan = clamp(options.canopySpan, 0.85, 1.15, 1.0);
    const hasBroadcastTower = options.hasBroadcastTower !== undefined ? Boolean(options.hasBroadcastTower) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpan, hasBroadcastTower, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_crimson: {
            concrete: '#D6DBE2', tarmac: '#2E333B', canopy: '#F0F4F8',
            livery: '#C93B4B', seatAlt: '#FFF6E5', steel: '#B8C4D0',
            darkSteel: '#343B44', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        silver_arrow: {
            concrete: '#CFD5DD', tarmac: '#2B3038', canopy: '#E4EBF2',
            livery: '#1F9D8F', seatAlt: '#363E4A', steel: '#C2CDD8',
            darkSteel: '#2E3540', glass: '#9CE0F6', glow: '#00E5FF'
        },
        midnight_gt: {
            concrete: '#5A6270', tarmac: '#22262E', canopy: '#323A48',
            livery: '#2F6FD6', seatAlt: '#D8E2EE', steel: '#9BA8B8',
            darkSteel: '#252B34', glass: '#76C4EA', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = 24.0 * S * canopySpan;
    const D = 13.6 * S;
    const L = strictLayout({
        S, W, D,
        padH: 0.36 * S,
        concourseH: 3.30 * S,
        tierCount: 6,
        tierRise: 1.18 * S,
        tierRun: 1.52 * S,
        bowlFrontZ: 5.55 * S,
        aisleW: 1.75 * S,
        skyboxH: 4.35 * S,
        skyboxD: 2.85 * S,
        skyboxRearZ: -6.42 * S,
        canopyRearY: 15.65 * S,
        canopyFrontY: 18.25 * S,
        canopyFrontZ: 6.45 * S,
        canopyRearZ: -6.55 * S,
        mastTopY: 22.85 * S,
        towerW: 3.45 * S,
        towerD: 3.65 * S,
        towerX: W * 0.5 + 1.95 * S,
        towerZ: -1.65 * S,
        towerShaftH: 16.8 * S,
        towerCabH: 3.55 * S,
        towerTotalH: 24.6 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matConcrete = makeMat('mat_gs_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matTarmac = makeMat('mat_gs_tarmac', 'stone_mineral', {
        color: pal.tarmac, roughness: 0.90, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matCanopy = makeMat('mat_gs_canopy', 'primary_surface', {
        color: pal.canopy, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matLivery = makeMat('mat_gs_livery', 'secondary_trim', {
        color: pal.livery, roughness: 0.46, metalness: 0.08
    });
    const matSeatAlt = makeMat('mat_gs_seat_alt', 'cloth_accent', {
        color: pal.seatAlt, roughness: 0.62, metalness: 0.02
    });
    const matSteel = makeMat('mat_gs_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_gs_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_gs_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matEmissive = makeMat('mat_gs_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gs_concrete) matByName.mat_gs_concrete.color.set(p.concrete);
        if (matByName.mat_gs_tarmac) matByName.mat_gs_tarmac.color.set(p.tarmac);
        if (matByName.mat_gs_canopy) matByName.mat_gs_canopy.color.set(p.canopy);
        if (matByName.mat_gs_livery) matByName.mat_gs_livery.color.set(p.livery);
        if (matByName.mat_gs_seat_alt) matByName.mat_gs_seat_alt.color.set(p.seatAlt);
        if (matByName.mat_gs_steel) matByName.mat_gs_steel.color.set(p.steel);
        if (matByName.mat_gs_dark_steel) matByName.mat_gs_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_gs_emissive) {
            matByName.mat_gs_emissive.color.set(g);
            setDayEmissive(matByName.mat_gs_emissive, g, 0.35);
            setNightEmissive(matByName.mat_gs_emissive, g, 1.65);
        }
    });

    // 1. Concourse Plinth & Recessed Entry Portals
    const padW = hasBroadcastTower ? L.W + L.towerW + 2.4 * S : L.W + 1.8 * S;
    const padCenterX = hasBroadcastTower ? (L.towerW + 0.6 * S) * 0.5 : 0;
    const tarmacPad = markNamedPart(makeMesh(
        'grandstand_tarmac_plinth',
        makeRoundedBox(padW, L.padH, L.D + 1.5 * S, 0.12 * S, 2, smooth),
        matTarmac
    ));
    tarmacPad.position.set(padCenterX, L.padH * 0.5, 0);
    animGroup.add(tarmacPad);

    const concourseBase = markNamedPart(makeMesh(
        'grandstand_concourse_base',
        makeRoundedBox(L.W, L.concourseH - 0.24 * S, L.D, 0.14 * S, 2, smooth),
        matConcrete
    ));
    concourseBase.position.set(0, L.padH + (L.concourseH - 0.24 * S) * 0.5 - 0.06 * S, 0);
    animGroup.add(concourseBase);

    const concourseCornice = markNamedPart(makeMesh(
        'grandstand_concourse_cornice',
        makeRoundedBox(L.W + 0.36 * S, 0.34 * S, L.D + 0.36 * S, 0.08 * S, 1, smooth),
        matDarkSteel
    ));
    concourseCornice.position.set(0, L.concourseH - 0.08 * S, 0);
    animGroup.add(concourseCornice);

    const portalGeo = makeRecessedPanel(3.1 * S, 2.25 * S, 0.56 * S, 0.26 * S, 0.34 * S, 0.05 * S);
    const portalXs = [-L.W * 0.30, 0, L.W * 0.30];
    for (const [idx, px] of portalXs.entries()) {
        const portal = markNamedPart(makeMesh(`grandstand_entry_portal_${idx + 1}`, portalGeo, matDarkSteel));
        portal.position.set(px, L.padH + 1.12 * S, L.D * 0.5 + 0.12 * S);
        animGroup.add(portal);
    }
    portalGeo.dispose();

    const matGateSign = makeCanvasDecal('mat_gs_gate_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.livery;
        ctx2d.fillRect(0, 0, 44, h);
        ctx2d.fillRect(w - 44, 0, 44, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GATE A · MAIN STAND', w * 0.5, h * 0.52, w - 120);
    }, { width: 512, height: 144, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('grandstand_gate_sign_decal', concourseBase, matGateSign, [3.6 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 1.05 * S], surfaceOffset: 0.024 * S, parent: animGroup
    });

    const kioskGeo = makeRoundedBox(1.85 * S, 1.95 * S, 0.72 * S, 0.08 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const kiosk = makeMesh(`grandstand_ticket_kiosk_${sx > 0 ? 'l' : 'r'}`, kioskGeo, matLivery);
        kiosk.position.set(sx * (L.W * 0.15), L.padH + 0.96 * S, L.D * 0.5 + 0.28 * S);
        animGroup.add(kiosk);
    }
    kioskGeo.dispose();

    // 2. Tiered Seating Bowl, Color-Blocked Seats & Stair Aisles
    const aisleX = L.W * 0.18;
    const outerSpanW = (L.W * 0.5 - aisleX - L.aisleW * 0.5) - 0.55 * S;
    const centerSpanW = (aisleX * 2 - L.aisleW) - 0.35 * S;
    const outerCenterX = aisleX + L.aisleW * 0.5 + outerSpanW * 0.5 + 0.12 * S;

    const bowlTopY = L.concourseH + L.tierCount * L.tierRise;
    const seatDepth = 0.62 * S;
    const seatH = 0.44 * S;
    const backH = 0.52 * S;
    const backThick = 0.14 * S;

    for (let ti = 0; ti < L.tierCount; ti++) {
        const zFront = L.bowlFrontZ - ti * L.tierRun;
        const zRear = -L.D * 0.5 + 0.22 * S + ti * 0.03 * S;
        const tierD = Math.max(1.2 * S, zFront - zRear);
        const tierW = L.W - 0.16 * S - ti * 0.04 * S;
        const yBot = L.concourseH + ti * L.tierRise - 0.08 * S;
        const yMid = yBot + (L.tierRise + 0.08 * S) * 0.5;

        const tierMesh = markNamedPart(makeMesh(
            `grandstand_seating_tier_${ti + 1}`,
            makeRoundedBox(tierW, L.tierRise + 0.08 * S, tierD, 0.07 * S, 1, smooth),
            matConcrete
        ));
        tierMesh.position.set(0, yMid, zRear + tierD * 0.5);
        animGroup.add(tierMesh);

        const seatY = L.concourseH + (ti + 1) * L.tierRise + seatH * 0.5 - 0.05 * S;
        const seatZ = zFront - 0.76 * S;
        const rowMat = ti % 2 === 0 ? matLivery : matSeatAlt;

        const bankSpecs = [
            { tag: 'l', cx: outerCenterX, bw: outerSpanW },
            { tag: 'c', cx: 0, bw: centerSpanW },
            { tag: 'r', cx: -outerCenterX, bw: outerSpanW }
        ];
        for (const bank of bankSpecs) {
            const bench = makeMesh(
                `grandstand_seat_row_${ti + 1}_${bank.tag}`,
                makeRoundedBox(bank.bw, seatH, seatDepth, 0.06 * S, 1, smooth),
                rowMat
            );
            bench.position.set(bank.cx, seatY, seatZ);
            animGroup.add(bench);

            const back = makeMesh(
                `grandstand_seat_back_${ti + 1}_${bank.tag}`,
                makeRoundedBox(bank.bw - 0.08 * S, backH, backThick, 0.04 * S, 1, smooth),
                rowMat
            );
            back.position.set(bank.cx, seatY + 0.34 * S, seatZ - seatDepth * 0.42);
            back.rotation.x = -0.14;
            animGroup.add(back);
        }
    }

    // Front Safety Parapet, Glass Rail & Sponsor Fascia
    const parapet = markNamedPart(makeMesh(
        'grandstand_front_parapet',
        makeRoundedBox(L.W - 0.24 * S, 0.96 * S, 0.38 * S, 0.06 * S, 1, smooth),
        matCanopy
    ));
    parapet.position.set(0, L.concourseH + 0.44 * S, L.bowlFrontZ + 0.36 * S);
    animGroup.add(parapet);

    const frontGlassRail = makeMesh(
        'grandstand_front_glass_rail',
        makeRoundedBox(L.W - 0.42 * S, 0.62 * S, 0.08 * S, 0.02 * S, 1, 2.2),
        matGlass, false
    );
    frontGlassRail.position.set(0, L.concourseH + 1.18 * S, L.bowlFrontZ + 0.36 * S);
    animGroup.add(frontGlassRail);

    const railCap = makeMesh(
        'grandstand_front_rail_cap',
        makeRoundedBox(L.W - 0.36 * S, 0.10 * S, 0.14 * S, 0.03 * S, 1, smooth),
        matSteel
    );
    railCap.position.set(0, L.concourseH + 1.52 * S, L.bowlFrontZ + 0.36 * S);
    animGroup.add(railCap);

    // Stair Aisle Stringers & Center Handrails
    const aisleStartZ = L.bowlFrontZ + 0.05 * S;
    const aisleEndZ = L.bowlFrontZ - (L.tierCount - 0.3) * L.tierRun;
    for (const sx of [-1, 1]) {
        const ax = sx * aisleX;
        const ramp = makeStrutBetween(
            `grandstand_aisle_ramp_${sx > 0 ? 'l' : 'r'}`,
            [ax, L.concourseH + 0.15 * S, aisleStartZ],
            [ax, bowlTopY + 0.05 * S, aisleEndZ],
            0.34 * S, matTarmac, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
        void ramp;
        makeStrutBetween(
            `grandstand_aisle_handrail_${sx > 0 ? 'l' : 'r'}`,
            [ax, L.concourseH + 1.05 * S, aisleStartZ - 0.25 * S],
            [ax, bowlTopY + 0.92 * S, aisleEndZ + 0.15 * S],
            0.06 * S, matSteel, { embed: 0.05 * S, radialSeg: 6, parent: animGroup }
        );
        for (const postFrac of [0.08, 0.52, 0.94]) {
            const py = L.concourseH + 0.12 * S + (bowlTopY - L.concourseH) * postFrac;
            const pz = aisleStartZ + (aisleEndZ - aisleStartZ) * postFrac;
            makeStrutBetween(
                `grandstand_handrail_post_${sx > 0 ? 'l' : 'r'}_${Math.round(postFrac * 10)}`,
                [ax, py, pz],
                [ax, py + 0.96 * S, pz],
                0.045 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 3. Elevated VIP Hospitality & Press Skybox Mezzanine
    const skyboxW = L.W - 0.85 * S;
    const skyboxCenterZ = L.skyboxRearZ + L.skyboxD * 0.5;
    const skyboxBaseY = bowlTopY - 0.10 * S;

    const skyboxShell = markNamedPart(makeMesh(
        'grandstand_vip_skybox_shell',
        makeRoundedBox(skyboxW, L.skyboxH, L.skyboxD, 0.12 * S, 2, smooth),
        matConcrete
    ));
    skyboxShell.position.set(0, skyboxBaseY + L.skyboxH * 0.5, skyboxCenterZ);
    animGroup.add(skyboxShell);

    const skyboxGlass = markNamedPart(makeMesh(
        'grandstand_vip_skybox_glass',
        makeRoundedBox(skyboxW - 0.55 * S, L.skyboxH * 0.64, 0.16 * S, 0.04 * S, 1, 2.2),
        matGlass, false
    ));
    skyboxGlass.position.set(0, skyboxBaseY + L.skyboxH * 0.54, skyboxCenterZ + L.skyboxD * 0.5 + 0.04 * S);
    animGroup.add(skyboxGlass);

    const skyboxGlowStrip = makeMesh(
        'grandstand_vip_interior_glow',
        makeRoundedBox(skyboxW - 1.4 * S, 0.26 * S, 0.12 * S, 0.03 * S, 1, 2.2),
        matEmissive, false
    );
    skyboxGlowStrip.position.set(0, skyboxBaseY + L.skyboxH * 0.80, skyboxCenterZ + L.skyboxD * 0.5 - 0.14 * S);
    animGroup.add(skyboxGlowStrip);

    const mullionGeo = makeRoundedBox(0.16 * S, L.skyboxH * 0.72, 0.24 * S, 0.03 * S, 1, smooth);
    for (let mi = -3; mi <= 3; mi++) {
        const mullion = makeMesh(`grandstand_skybox_mullion_${mi + 4}`, mullionGeo, matDarkSteel);
        mullion.position.set(mi * (skyboxW * 0.145), skyboxBaseY + L.skyboxH * 0.54, skyboxCenterZ + L.skyboxD * 0.5 + 0.08 * S);
        animGroup.add(mullion);
    }
    mullionGeo.dispose();

    const skyboxCornice = makeMesh(
        'grandstand_skybox_cornice',
        makeRoundedBox(skyboxW + 0.44 * S, 0.42 * S, L.skyboxD + 0.44 * S, 0.08 * S, 1, smooth),
        matDarkSteel
    );
    skyboxCornice.position.set(0, skyboxBaseY + L.skyboxH + 0.14 * S, skyboxCenterZ);
    animGroup.add(skyboxCornice);

    // Rear Architectural Gallery, Utility Bays & Structural A-Frame Bents (Back-3/4 Polish)
    const rearGallery = makeMesh(
        'grandstand_rear_gallery_deck',
        makeRoundedBox(L.W - 0.6 * S, 0.36 * S, 1.35 * S, 0.07 * S, 1, smooth),
        matDarkSteel
    );
    rearGallery.position.set(0, L.concourseH + 2.8 * S, -L.D * 0.5 - 0.45 * S);
    animGroup.add(rearGallery);

    const rearPortal = makeMesh(
        'grandstand_rear_vip_portal',
        makeRecessedPanel(3.4 * S, 2.3 * S, 0.56 * S, 0.26 * S, 0.34 * S, 0.05 * S, { upAxis: '-z' }),
        matDarkSteel
    );
    rearPortal.position.set(0, L.padH + 1.15 * S, -L.D * 0.5 - 0.12 * S);
    animGroup.add(rearPortal);

    const hvacGeo = makeRoundedBox(1.8 * S, 1.15 * S, 0.95 * S, 0.08 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const hvac = makeMesh(`grandstand_rear_hvac_${sx > 0 ? 'l' : 'r'}`, hvacGeo, matSteel);
        hvac.position.set(sx * (L.W * 0.32), L.padH + 0.58 * S, -L.D * 0.5 - 0.42 * S);
        animGroup.add(hvac);
    }
    hvacGeo.dispose();

    // 4. Cable-Stayed Cantilevered Aerodynamic Motorsport Canopy
    const mastFracs = [-0.44, -0.22, 0, 0.22, 0.44];
    const rMast = 0.26 * S;
    const rRib = 0.22 * S;
    const rCable = 0.055 * S;

    for (const [idx, frac] of mastFracs.entries()) {
        const mx = L.W * frac;
        makeStrutBetween(
            `grandstand_rear_mast_${idx + 1}`,
            [mx, L.padH, L.canopyRearZ - 0.25 * S],
            [mx, L.mastTopY, L.canopyRearZ + 0.15 * S],
            [rMast * 1.18, rMast * 0.72], matSteel, { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `grandstand_rear_brace_${idx + 1}`,
            [mx, L.padH + 0.4 * S, L.canopyRearZ - 1.15 * S],
            [mx, L.concourseH + 4.8 * S, L.canopyRearZ + 0.10 * S],
            0.16 * S, matDarkSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `grandstand_canopy_rib_${idx + 1}`,
            [mx, L.canopyRearY, L.canopyRearZ],
            [mx, L.canopyFrontY, L.canopyFrontZ - 0.25 * S],
            [rRib * 1.15, rRib * 0.75], matDarkSteel, { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `grandstand_tension_cable_${idx + 1}`,
            [mx, L.mastTopY - 0.35 * S, L.canopyRearZ + 0.18 * S],
            [mx, L.canopyFrontY + 0.18 * S, L.canopyFrontZ - 1.10 * S],
            rCable, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
        makeStrutBetween(
            `grandstand_mid_cable_${idx + 1}`,
            [mx, L.mastTopY - 1.25 * S, L.canopyRearZ + 0.18 * S],
            [mx, (L.canopyRearY + L.canopyFrontY) * 0.5 + 0.22 * S, 0.25 * S],
            rCable * 0.85, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const canopySpanZ = L.canopyFrontZ - L.canopyRearZ;
    const canopyPitch = -Math.atan2(L.canopyFrontY - L.canopyRearY, canopySpanZ);
    const canopyLen = Math.hypot(canopySpanZ, L.canopyFrontY - L.canopyRearY);
    const canopyMidY = (L.canopyRearY + L.canopyFrontY) * 0.5 + 0.28 * S;
    const canopyMidZ = (L.canopyRearZ + L.canopyFrontZ) * 0.5;

    const canopyRoof = markNamedPart(makeMesh(
        'grandstand_canopy_roof',
        bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.65 * S, 0.42 * S, canopyLen, 0.10 * S, 2, smooth)),
        matCanopy
    ));
    canopyRoof.position.set(0, canopyMidY, canopyMidZ);
    canopyRoof.rotation.x = canopyPitch;
    animGroup.add(canopyRoof);

    const roofLiveryStripe = makeMesh(
        'grandstand_canopy_livery_stripe',
        makeRoundedBox(L.W * 0.32, 0.12 * S, canopyLen - 0.55 * S, 0.04 * S, 1, smooth),
        matLivery
    );
    roofLiveryStripe.position.set(0, canopyMidY + 0.26 * S, canopyMidZ);
    roofLiveryStripe.rotation.x = canopyPitch;
    animGroup.add(roofLiveryStripe);

    const endplateGeo = makeRoundedBox(0.28 * S, 1.45 * S, canopyLen + 0.25 * S, 0.07 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const ep = makeMesh(`grandstand_canopy_endplate_${sx > 0 ? 'l' : 'r'}`, endplateGeo, matLivery);
        ep.position.set(sx * (L.W * 0.5 + 0.36 * S), canopyMidY - 0.22 * S, canopyMidZ);
        ep.rotation.x = canopyPitch;
        animGroup.add(ep);
    }
    endplateGeo.dispose();

    const frontFascia = markNamedPart(makeMesh(
        'grandstand_front_sponsor_fascia',
        makeRoundedBox(L.W + 0.25 * S, 1.42 * S, 0.38 * S, 0.07 * S, 1, smooth),
        matDarkSteel
    ));
    frontFascia.position.set(0, L.canopyFrontY + 0.18 * S, L.canopyFrontZ + 0.12 * S);
    animGroup.add(frontFascia);

    const matSponsorDecal = makeCanvasDecal('mat_gs_sponsor_banner', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        const sq = 22;
        for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 3; col++) {
                ctx2d.fillStyle = (row + col) % 2 === 0 ? '#FFF6E5' : '#1B2028';
                ctx2d.fillRect(14 + col * sq, 20 + row * sq, sq, sq);
                ctx2d.fillRect(w - 14 - (col + 1) * sq, 20 + row * sq, sq, sq);
            }
        }
        ctx2d.fillStyle = pal.livery;
        ctx2d.fillRect(96, 12, w - 192, 10);
        ctx2d.fillRect(96, h - 22, w - 192, 10);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('APEX GRAND PRIX · CIRCUIT 01', w * 0.5, h * 0.52, w - 220);
    }, { width: 512, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('grandstand_sponsor_decal', frontFascia, matSponsorDecal, [L.W * 0.72, 1.08 * S], {
        face: '+z', surfaceOffset: 0.024 * S, parent: animGroup
    });

    const lipGlow = makeMesh(
        'grandstand_fascia_led_strip',
        makeRoundedBox(L.W - 0.6 * S, 0.14 * S, 0.12 * S, 0.03 * S, 1, 2.2),
        matEmissive, false
    );
    lipGlow.position.set(0, L.canopyFrontY - 0.54 * S, L.canopyFrontZ + 0.24 * S);
    animGroup.add(lipGlow);

    // 5. Optional Asymmetric Race-Control & LED Lap-Timing Broadcast Tower
    if (hasBroadcastTower) {
        const towerShaft = markNamedPart(makeMesh(
            'grandstand_broadcast_tower_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerShaftH, L.towerD, 0.14 * S, 2, smooth)),
            matConcrete
        ));
        towerShaft.position.set(L.towerX, L.padH + L.towerShaftH * 0.5 - 0.06 * S, L.towerZ);
        animGroup.add(towerShaft);

        const skyBridge = makeMesh(
            'grandstand_tower_skybridge',
            makeRoundedBox(2.6 * S, 2.55 * S, 2.35 * S, 0.08 * S, 1, smooth),
            matDarkSteel
        );
        skyBridge.position.set(L.W * 0.5 + 0.35 * S, skyboxBaseY + 1.45 * S, L.towerZ - 1.15 * S);
        animGroup.add(skyBridge);

        const cabY = L.padH + L.towerShaftH + L.towerCabH * 0.5 - 0.10 * S;
        const towerCab = markNamedPart(makeMesh(
            'grandstand_control_cab_body',
            makeRoundedBox(L.towerW + 0.95 * S, L.towerCabH, L.towerD + 0.95 * S, 0.12 * S, 2, smooth),
            matDarkSteel
        ));
        towerCab.position.set(L.towerX, cabY, L.towerZ);
        animGroup.add(towerCab);

        const cabGlass = makeMesh(
            'grandstand_control_cab_glass',
            makeRoundedBox(L.towerW + 1.06 * S, L.towerCabH * 0.56, L.towerD + 1.06 * S, 0.06 * S, 1, 2.2),
            matGlass, false
        );
        cabGlass.position.set(L.towerX, cabY + 0.12 * S, L.towerZ);
        animGroup.add(cabGlass);

        const cabRoof = makeMesh(
            'grandstand_control_cab_roof',
            makeRoundedBox(L.towerW + 1.45 * S, 0.44 * S, L.towerD + 1.45 * S, 0.08 * S, 1, smooth),
            matCanopy
        );
        cabRoof.position.set(L.towerX, cabY + L.towerCabH * 0.5 + 0.14 * S, L.towerZ);
        animGroup.add(cabRoof);

        const timingHousing = markNamedPart(makeMesh(
            'grandstand_timing_board_housing',
            makeRoundedBox(L.towerW * 0.78, 9.6 * S, 0.38 * S, 0.06 * S, 1, smooth),
            matDarkSteel
        ));
        timingHousing.position.set(L.towerX, L.padH + 10.6 * S, L.towerZ + L.towerD * 0.5 + 0.16 * S);
        animGroup.add(timingHousing);

        const matTimingDecal = makeCanvasDecal('mat_gs_timing_board', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = pal.livery;
            ctx2d.fillRect(14, 16, w - 28, 66);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LAP 42 / 56', w * 0.5, 50, w - 40);
            const rows = ['P1  VER  1:28.4', 'P2  NOR  +0.42', 'P3  LEC  +1.18', 'P4  HAM  +2.05', 'P5  PIA  +3.11', 'P6  RUS  +4.20'];
            ctx2d.font = 'bold 26px monospace';
            for (const [ri, label] of rows.entries()) {
                const ry = 122 + ri * 60;
                ctx2d.fillStyle = ri === 0 ? glowHex : '#222A36';
                ctx2d.fillRect(18, ry - 20, w - 36, 44);
                ctx2d.fillStyle = ri === 0 ? '#141820' : '#E8F2FC';
                ctx2d.fillText(label, w * 0.5, ry + 2, w - 48);
            }
        }, { width: 256, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
        mountSurfaceDecal('grandstand_timing_decal', timingHousing, matTimingDecal, [L.towerW * 0.68, 8.8 * S], {
            face: '+z', surfaceOffset: 0.022 * S, parent: animGroup
        });

        const cabRoofTopY = cabY + L.towerCabH * 0.5 + 0.36 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.58 * S, 0.04 * S], [0.76 * S, 0.38 * S], [0.52 * S, 0.72 * S], [0, 0.86 * S]
        ], 14);
        const radarDome = makeMesh('grandstand_tower_radar_dome', dishGeo, matCanopy);
        radarDome.position.set(L.towerX - 0.65 * S, cabRoofTopY - 0.04 * S, L.towerZ - 0.45 * S);
        animGroup.add(radarDome);
        dishGeo.dispose();

        makeStrutBetween(
            'grandstand_comms_spire',
            [L.towerX + 0.72 * S, cabRoofTopY - 0.08 * S, L.towerZ + 0.35 * S],
            [L.towerX + 0.72 * S, L.towerTotalH, L.towerZ + 0.35 * S],
            [0.14 * S, 0.045 * S], matSteel, { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );
        const rBeacon = 0.24 * S;
        const spireBeacon = makeMesh('grandstand_tower_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matEmissive, false);
        spireBeacon.position.set(L.towerX + 0.72 * S, L.towerTotalH + rBeacon * 0.65, L.towerZ + 0.35 * S);
        animGroup.add(spireBeacon);
    }

    // 6. Optional Stadium Floodlight Banks & Mast-Top Beacons
    if (hasFloodlights) {
        const floodGeo = makeRoundedBox(1.85 * S, 0.52 * S, 0.48 * S, 0.06 * S, 1, smooth);
        const lensGeo = makeRoundedBox(1.62 * S, 0.36 * S, 0.12 * S, 0.03 * S, 1, 2.2);
        const floodFracs = [-0.36, -0.12, 0.12, 0.36];
        for (const [fi, frac] of floodFracs.entries()) {
            const fx = L.W * frac;
            const fy = L.canopyFrontY - 0.58 * S;
            const fz = L.canopyFrontZ - 0.55 * S;
            makeStrutBetween(
                `grandstand_flood_bracket_${fi + 1}`,
                [fx, L.canopyFrontY + 0.05 * S, fz - 0.15 * S],
                [fx, fy + 0.12 * S, fz],
                0.08 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
            );
            const bank = markNamedPart(makeMesh(`grandstand_floodlight_bank_${fi + 1}`, floodGeo, matDarkSteel));
            bank.position.set(fx, fy, fz);
            bank.rotation.x = 0.38;
            animGroup.add(bank);
            const lens = makeMesh(`grandstand_floodlight_lens_${fi + 1}`, lensGeo, matEmissive, false);
            lens.position.set(fx, fy - 0.06 * S, fz + 0.22 * S);
            lens.rotation.x = 0.38;
            animGroup.add(lens);
        }
        floodGeo.dispose();
        lensGeo.dispose();

        const capLampGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [idx, frac] of mastFracs.entries()) {
            const lamp = makeMesh(`grandstand_mast_beacon_${idx + 1}`, capLampGeo, matEmissive, false);
            lamp.position.set(L.W * frac, L.mastTopY + 0.14 * S, L.canopyRearZ + 0.15 * S);
            animGroup.add(lamp);
        }
        capLampGeo.dispose();
    }

    // 7. Standard Landmark Sockets, Spectator Seat Array & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.padH, L.D * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    const roofMountPos = hasBroadcastTower
        ? [L.towerX, L.padH + L.towerShaftH + L.towerCabH + 0.42 * S, L.towerZ]
        : [0, canopyMidY + 0.55 * S, canopyMidZ];
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['vfx_status'] });

    addSocketArray({
        baseName: 'spectator_seat',
        parentNode: animGroup,
        origin: [-L.W * 0.38, L.concourseH + L.tierRise + seatH, L.bowlFrontZ - 0.76 * S],
        step: [L.W * 0.084, L.tierRise, -L.tierRun],
        counts: [10, L.tierCount, 1],
        rot: [0, 0, 0],
        accepts: ['character_rider'],
        description: 'Tiered grandstand spectator seat grid'
    });

    addCollider({
        name: 'col_grandstand_bowl',
        type: 'box',
        parentNode: animGroup,
        center: [0, bowlTopY * 0.5, 0],
        halfExtents: [L.W * 0.5 + 0.2 * S, bowlTopY * 0.5, L.D * 0.5 + 0.2 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_grandstand_skybox',
        type: 'box',
        parentNode: animGroup,
        center: [0, skyboxBaseY + L.skyboxH * 0.5, skyboxCenterZ],
        halfExtents: [skyboxW * 0.5, L.skyboxH * 0.5, L.skyboxD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_grandstand_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, canopyMidY, canopyMidZ],
        rot: [canopyPitch, 0, 0],
        halfExtents: [L.W * 0.5 + 0.45 * S, 0.45 * S, canopyLen * 0.5],
        layer: 'architecture'
    });
    if (hasBroadcastTower) {
        addCollider({
            name: 'col_broadcast_tower',
            type: 'box',
            parentNode: animGroup,
            center: [L.towerX, L.towerTotalH * 0.5, L.towerZ],
            halfExtents: [(L.towerW + 1.2 * S) * 0.5, L.towerTotalH * 0.5, (L.towerD + 1.2 * S) * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}