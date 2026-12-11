// Asset: marked_landing_pad | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical octagonal landing pad with 512px deck markings, blast deflectors, and optional ATC mast.
export const meta = {
    id: 'marked_landing_pad',
    name: 'Marked Tactical Landing Pad',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landing_zone', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['landing_pad', 'helipad', 'vtol', 'rts_base', 'aviation', 'tactical', 'structure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_amber', options: ['tactical_amber', 'rescue_red', 'orbital_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        markingType: { type: 'select', group: 'style', default: 'helipad_h', options: ['helipad_h', 'vtol_x', 'pad_01'] },
        padSize: { type: 'number', group: 'proportion', default: 9.6, min: 8.0, max: 11.2, step: 0.8 },
        hasControlMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tactical Helipad H', values: { colorway: 'tactical_amber', accentColor: '', markingType: 'helipad_h', padSize: 9.6, hasControlMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Pad', values: { colorway: 'tactical_amber', accentColor: '', markingType: 'pad_01', padSize: 8.0, hasControlMast: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy VTOL Starport', values: { colorway: 'orbital_cyan', accentColor: '', markingType: 'vtol_x', padSize: 11.2, hasControlMast: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Approach Beacon', values: { colorway: 'orbital_cyan', accentColor: '#00E5FF', markingType: 'helipad_h', padSize: 9.6, hasControlMast: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Rescue Open Deck', values: { colorway: 'rescue_red', accentColor: '#FF9E2C', markingType: 'vtol_x', padSize: 10.4, hasControlMast: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_atc_tower', 'vtol_transport_shuttle', 'mobile_fuel_bowser', 'perimeter_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_amber', 'rescue_red', 'orbital_cyan'], 'tactical_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const markingType = pick(options.markingType, ['helipad_h', 'vtol_x', 'pad_01'], 'helipad_h');
    const padSize = clamp(options.padSize, 8.0, 11.2, 9.6);
    const hasControlMast = options.hasControlMast !== undefined ? Boolean(options.hasControlMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, markingType, padSize, hasControlMast, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_amber: { concrete: '#6A717B', asphalt: '#343A43', deck: '#424954', hazard: '#E8A828', steel: '#525B66', sock: '#E86A28', glow: '#FF9E2C' },
        rescue_red: { concrete: '#757B84', asphalt: '#383E47', deck: '#474E59', hazard: '#D63D3D', steel: '#5B6470', sock: '#E84232', glow: '#FF4F38' },
        orbital_cyan: { concrete: '#5E6875', asphalt: '#2B323D', deck: '#384250', hazard: '#38B8E0', steel: '#4D5A6B', sock: '#F09030', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padSpan: padSize * S,
        rFound: padSize * 0.56 * S,
        rApron: padSize * 0.50 * S,
        rDeck: padSize * 0.44 * S,
        foundH: 0.44 * S,
        apronH: 0.42 * S,
        deckH: 0.22 * S,
        rampW: 2.55 * S,
        rampLen: 1.95 * S,
        mastH: 5.4 * S,
        hasControlMast
    });

    const matConcrete = makeMat('mat_pad_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02 });
    const matAsphalt = makeMat('mat_pad_asphalt', 'primary_surface', { color: pal.asphalt, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
    const matDeck = makeMat('mat_pad_deck', 'primary_surface', { color: pal.deck, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines' });
    const matHazard = makeMat('mat_pad_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.06 });
    const matSteel = makeMat('mat_pad_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkMetal = makeMat('mat_pad_dark_metal', 'metal_hardware', { color: '#2B3038', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84 });
    const matWindsock = makeMat('mat_pad_windsock', 'cloth_accent', { color: pal.sock, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_pad_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.54, depthWrite: false });
    const matGlow = makeMat('mat_pad_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pad_concrete) matByName.mat_pad_concrete.color.set(p.concrete);
        if (matByName.mat_pad_asphalt) matByName.mat_pad_asphalt.color.set(p.asphalt);
        if (matByName.mat_pad_deck) matByName.mat_pad_deck.color.set(p.deck);
        if (matByName.mat_pad_hazard) matByName.mat_pad_hazard.color.set(p.hazard);
        if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.steel);
        if (matByName.mat_pad_windsock) matByName.mat_pad_windsock.color.set(p.sock);
        if (matByName.mat_pad_beacon) {
            matByName.mat_pad_beacon.color.set(g);
            setDayEmissive(matByName.mat_pad_beacon, g, 0.35);
            setNightEmissive(matByName.mat_pad_beacon, g, 1.65);
        }
    });

    const makeOctPts = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (Math.PI / 8) + (i * Math.PI / 4);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const foundGeo = makeBeveledExtrude(makeOctPts(L.rFound), L.foundH, 0.08 * S, { axis: 'y', cornerRadius: 0.24 * S, bevelSegments: 2 });
    const foundMesh = markNamedPart(makeMesh('pad_foundation_plinth', foundGeo, matConcrete));
    foundMesh.position.set(0, L.foundH * 0.5 + 0.08 * S, 0);
    animGroup.add(foundMesh);
    foundGeo.dispose();
    const foundTopY = new THREE.Box3().setFromObject(foundMesh).max.y;

    const apronGeo = makeBeveledExtrude(makeOctPts(L.rApron), L.apronH, 0.06 * S, { axis: 'y', cornerRadius: 0.20 * S, bevelSegments: 2 });
    const apronMesh = markNamedPart(makeMesh('pad_deck_apron', apronGeo, matAsphalt));
    apronMesh.position.set(0, foundTopY + L.apronH * 0.5 + 0.02 * S, 0);
    animGroup.add(apronMesh);
    apronGeo.dispose();
    const apronTopY = new THREE.Box3().setFromObject(apronMesh).max.y;

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rDeck), L.deckH, 0.05 * S, { axis: 'y', cornerRadius: 0.16 * S, bevelSegments: 2 }));
    const mainDeck = markNamedPart(makeMesh('pad_main_deck', deckGeo, matDeck));
    mainDeck.position.set(0, apronTopY + L.deckH * 0.5 + 0.01 * S, 0);
    animGroup.add(mainDeck);
    deckGeo.dispose();
    const deckTopY = new THREE.Box3().setFromObject(mainDeck).max.y;

    const matMarking = makeCanvasDecal('mat_pad_markings', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 18;
        ctx2d.setLineDash([28, 16]);
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.setLineDash([]);

        ctx2d.strokeStyle = '#F2F5F8';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.fillRect(-14, -w * 0.41, 28, 36);
            ctx2d.restore();
        }

        ctx2d.fillStyle = '#F2F5F8';
        if (markingType === 'helipad_h') {
            ctx2d.fillRect(cx - 86, cy - 108, 34, 216);
            ctx2d.fillRect(cx + 52, cy - 108, 34, 216);
            ctx2d.fillRect(cx - 56, cy - 18, 112, 36);
        } else if (markingType === 'vtol_x') {
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(Math.PI * 0.25);
            ctx2d.fillRect(-20, -116, 40, 232);
            ctx2d.fillRect(-116, -20, 232, 40);
            ctx2d.restore();
            ctx2d.strokeStyle = pal.hazard;
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(cx - 98, cy - 98, 196, 196);
        } else {
            ctx2d.font = 'bold 148px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('01', cx, cy - 8, 220);
            ctx2d.fillStyle = pal.hazard;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy + 72);
            ctx2d.lineTo(cx - 46, cy + 112);
            ctx2d.lineTo(cx + 46, cy + 112);
            ctx2d.closePath();
            ctx2d.fill();
        }

        ctx2d.fillStyle = pal.hazard;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAX 24T  CLEAR ZONE', cx, cy + w * 0.395, 240);
    }, { width: 512, height: 512, roughness: 0.56, metalness: 0.04, clipCircle: true });

    mountSurfaceDecal('pad_marking_decal', mainDeck, matMarking, [L.rDeck * 1.64, L.rDeck * 1.64], {
        face: '+y', shape: 'circle', surfaceOffset: 0.016 * S, parent: animGroup
    });

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, apronTopY + 0.06 * S, 0.72 * S, 0.08 * S, 2, 2.4, 0.78));
    for (let i = 0; i < 8; i++) {
        const ang = i * Math.PI * 0.25;
        const rButt = L.rFound * 0.90;
        const b = makeMesh(`pad_buttress_${i + 1}`, buttGeo, matConcrete);
        b.position.set(Math.sin(ang) * rButt, (apronTopY + 0.06 * S) * 0.5, Math.cos(ang) * rButt);
        b.rotation.y = ang;
        animGroup.add(b);
    }
    buttGeo.dispose();

    const beaconBaseGeo = makeRoundedBox(0.46 * S, 0.24 * S, 0.46 * S, 0.06 * S, 2, 2.4, 0.84);
    const beaconLensGeo = new THREE.SphereGeometry(0.15 * S, 10, 8);
    const rBeacon = L.rApron * 0.87;
    for (let i = 0; i < 8; i++) {
        const ang = (Math.PI / 8) + i * Math.PI * 0.25;
        const bx = Math.cos(ang) * rBeacon;
        const bz = Math.sin(ang) * rBeacon;
        const pod = makeMesh(`pad_beacon_pod_${i + 1}`, beaconBaseGeo, matDarkMetal);
        pod.position.set(bx, apronTopY + 0.09 * S, bz);
        pod.rotation.y = -ang;
        const lens = makeMesh(`pad_beacon_lens_${i + 1}`, beaconLensGeo, matGlow, false);
        lens.position.set(bx, apronTopY + 0.22 * S, bz);
        animGroup.add(pod, lens);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    const tieGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.32 * S, 0.03 * S, 1, 2.5);
    const rTie = L.rDeck * 0.68;
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * Math.PI * 0.5;
        const tie = makeMesh(`pad_tiedown_${i + 1}`, tieGeo, matSteel);
        tie.position.set(Math.cos(ang) * rTie, deckTopY + 0.02 * S, Math.sin(ang) * rTie);
        tie.rotation.y = ang;
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const apronFaceZ = L.rApron * Math.cos(Math.PI / 8);
    const rampStartZ = apronFaceZ - 0.18 * S;
    const rampEndZ = rampStartZ + L.rampLen;
    const rampPts = [[rampStartZ, 0], [rampEndZ, 0], [rampEndZ, 0.14 * S], [rampStartZ, deckTopY - 0.02 * S]];
    const rampGeo = makeBeveledExtrude(rampPts, L.rampW, 0.04 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 });
    const rampMesh = markNamedPart(makeMesh('pad_front_ramp', rampGeo, matConcrete));
    rampMesh.position.set(0, 0, 0);
    animGroup.add(rampMesh);
    rampGeo.dispose();

    const curbGeo = makeRoundedBox(0.24 * S, 0.32 * S, L.rampLen * 0.94, 0.04 * S, 2, 2.5);
    const guideGeo = makeRoundedBox(0.14 * S, 0.08 * S, 0.85 * S, 0.02 * S, 1, 2.5);
    const rampSlope = Math.atan2(deckTopY - 0.16 * S, L.rampLen);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`pad_ramp_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matHazard);
        curb.position.set(sgn * (L.rampW * 0.5 + 0.08 * S), deckTopY * 0.52, (rampStartZ + rampEndZ) * 0.5);
        curb.rotation.x = rampSlope;
        const guide = makeMesh(`pad_approach_light_${sgn > 0 ? 'l' : 'r'}`, guideGeo, matGlow, false);
        guide.position.set(sgn * (L.rampW * 0.5 + 0.08 * S), deckTopY * 0.64 + 0.08 * S, (rampStartZ + rampEndZ) * 0.5);
        guide.rotation.x = rampSlope;
        animGroup.add(curb, guide);
    }
    curbGeo.dispose();
    guideGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_pad_sign_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 22 - 28, 28);
            ctx2d.lineTo(sx - 28, 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD-01 // VTOL', w * 0.5, h * 0.62, w - 48);
    }, { width: 512, height: 160, roughness: 0.42, metalness: 0.14 });

    const signBlock = makeMesh('pad_front_sign_block', makeRoundedBox(1.85 * S, 0.62 * S, 0.24 * S, 0.04 * S, 2, 2.5), matDarkMetal);
    signBlock.position.set(L.rampW * 0.5 + 1.25 * S, foundTopY + 0.24 * S, apronFaceZ + 0.06 * S);
    animGroup.add(signBlock);
    mountSurfaceDecal('pad_front_sign_decal', signBlock, matPlaque, [1.62 * S, 0.48 * S], { face: '+z', surfaceOffset: 0.015 * S, parent: animGroup });

    const catchGeo = makeRoundedBox(L.padSpan * 0.30, 0.10 * S, 0.64 * S, 0.03 * S, 2, 2.5);
    const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.25, -Math.PI * 0.75];
    for (const [di, ang] of diagAngles.entries()) {
        const nx = Math.sin(ang), nz = Math.cos(ang);
        const rEdge = L.rApron * Math.cos(Math.PI / 8);
        const frame = makeMesh(`pad_safety_net_frame_${di + 1}`, catchGeo, matSteel);
        frame.position.set(nx * (rEdge + 0.28 * S), apronTopY + 0.06 * S, nz * (rEdge + 0.28 * S));
        frame.rotation.set(0, ang, 0);
        frame.rotateX(-0.22);
        animGroup.add(frame);
        for (const sgn of [-1, 1]) {
            const tx = Math.cos(ang) * sgn * L.padSpan * 0.11;
            const tz = -Math.sin(ang) * sgn * L.padSpan * 0.11;
            makeStrutBetween(
                `pad_net_strut_${di + 1}_${sgn > 0 ? 'l' : 'r'}`,
                [nx * (rEdge - 0.10 * S) + tx, foundTopY + 0.12 * S, nz * (rEdge - 0.10 * S) + tz],
                [nx * (rEdge + 0.46 * S) + tx, apronTopY + 0.12 * S, nz * (rEdge + 0.46 * S) + tz],
                0.045 * S, matDarkMetal, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    catchGeo.dispose();

    const blastShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88 * S, 1.32 * S, 0.18 * S, 0.04 * S, 2, 2.4));
    const blastAnchorGeo = makeRoundedBox(1.96 * S, 0.26 * S, 0.56 * S, 0.04 * S, 2, 2.5);
    const blastZ = -(apronFaceZ - 0.52 * S);
    for (const [bi, bx] of [[-1.25 * S], [1.25 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const anchor = makeMesh(`pad_blast_anchor_${bi}`, blastAnchorGeo, matDarkMetal);
        anchor.position.set(bx, apronTopY + 0.09 * S, blastZ);
        const shield = markNamedPart(makeMesh(`pad_blast_deflector_${bi}`, blastShieldGeo, matSteel));
        shield.position.set(bx, apronTopY + 0.68 * S, blastZ - 0.12 * S);
        shield.rotation.x = -0.52;
        animGroup.add(anchor, shield);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `pad_blast_strut_${bi}_${sgn > 0 ? 'l' : 'r'}`,
                [bx + sgn * 0.62 * S, apronTopY + 0.14 * S, blastZ - 0.22 * S],
                [bx + sgn * 0.62 * S, apronTopY + 0.92 * S, blastZ - 0.34 * S],
                0.055 * S, matHazard, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }
    blastShieldGeo.dispose();
    blastAnchorGeo.dispose();

    const serviceBay = markNamedPart(makeMesh('pad_fuel_service_bay', makeRecessedPanel(0.46 * S, 0.72 * S, 1.48 * S, 0.09 * S, 0.24 * S, 0.03 * S, { upAxis: '+x' }), matDarkMetal));
    serviceBay.position.set(apronFaceZ + 0.08 * S, foundTopY + 0.34 * S, 0);
    animGroup.add(serviceBay);

    const matFuelUi = makeCanvasDecal('mat_pad_fuel_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 48, 120, 22);
        ctx2d.fillRect(36, 86, 170, 22);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(36, 130, 96, 48);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FUEL OK', 150, 162, 130);
    }, { width: 320, height: 224, roughness: 0.26, metalness: 0.08, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pad_fuel_ui_decal', serviceBay, matFuelUi, [1.10 * S, 0.48 * S], { face: '+x', insideRecess: true, recessDepth: 0.24 * S, surfaceOffset: 0.012 * S, parent: animGroup });

    const hoseReelGeo = makeLatheProfile([[0, -0.14 * S], [0.22 * S, -0.14 * S], [0.22 * S, 0.14 * S], [0, 0.14 * S]], 14);
    hoseReelGeo.rotateZ(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const reel = makeMesh(`pad_fuel_reel_${sgn > 0 ? 'f' : 'b'}`, hoseReelGeo, matHazard);
        reel.position.set(apronFaceZ + 0.12 * S, foundTopY + 0.34 * S, sgn * 1.12 * S);
        animGroup.add(reel);
    }
    hoseReelGeo.dispose();

    const conduitPts = [[apronFaceZ - 0.12 * S, foundTopY + 0.34 * S, 0.96 * S], [apronFaceZ + 0.14 * S, foundTopY + 0.42 * S, 0.72 * S], [apronFaceZ + 0.02 * S, foundTopY + 0.38 * S, 0.46 * S]];
    const conduitGeo = makeTaperedTube(conduitPts, 0.045 * S, 10, 8);
    animGroup.add(makeMesh('pad_fuel_conduit', conduitGeo, matSteel));
    conduitGeo.dispose();

    let beaconSocketPos = [0, deckTopY + 0.10 * S, -L.rApron * 0.85];

    if (L.hasControlMast) {
        const mastX = -(L.rApron * 0.68);
        const mastZ = -(L.rApron * 0.62);
        const mastPed = markNamedPart(makeMesh('pad_atc_pedestal', makeRoundedBox(1.55 * S, 1.45 * S, 1.55 * S, 0.08 * S, 2, 2.4, 0.90), matConcrete));
        mastPed.position.set(mastX, 0.725 * S, mastZ);
        animGroup.add(mastPed);

        const pedTopY = 1.44 * S;
        const mastCol = markNamedPart(makeMesh('pad_atc_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.mastH, 0.46 * S, 0.06 * S, 2, 2.5, 0.66)), matSteel));
        mastCol.position.set(mastX, pedTopY + L.mastH * 0.5 - 0.06 * S, mastZ);
        animGroup.add(mastCol);

        const collarGeo = makeRoundedBox(0.62 * S, 0.18 * S, 0.62 * S, 0.04 * S, 1, 2.5);
        for (let ci = 1; ci <= 3; ci++) {
            const col = makeMesh(`pad_mast_collar_${ci}`, collarGeo, matHazard);
            col.position.set(mastX, pedTopY + L.mastH * (ci * 0.24), mastZ);
            animGroup.add(col);
        }
        collarGeo.dispose();

        const cabY = pedTopY + L.mastH * 0.72;
        const cabBase = markNamedPart(makeMesh('pad_atc_housing', makeRoundedBox(1.18 * S, 0.88 * S, 1.18 * S, 0.08 * S, 2, 2.4), matDarkMetal));
        cabBase.position.set(mastX, cabY, mastZ);
        const cabGlass = makeMesh('pad_atc_visor_glass', makeRoundedBox(1.24 * S, 0.42 * S, 1.24 * S, 0.06 * S, 2, 2.4), matGlass, false);
        cabGlass.position.set(mastX, cabY + 0.06 * S, mastZ);
        const cabRoof = makeMesh('pad_atc_roof', makeRoundedBox(1.32 * S, 0.16 * S, 1.32 * S, 0.05 * S, 2, 2.4), matHazard);
        cabRoof.position.set(mastX, cabY + 0.48 * S, mastZ);
        animGroup.add(cabBase, cabGlass, cabRoof);

        const mastTopY = pedTopY + L.mastH;
        const tipStrobe = makeMesh('pad_aviation_strobe', new THREE.SphereGeometry(0.20 * S, 10, 8), matGlow, false);
        tipStrobe.position.set(mastX, mastTopY + 0.14 * S, mastZ);
        animGroup.add(tipStrobe);
        beaconSocketPos = [mastX, mastTopY + 0.34 * S, mastZ];

        const dishGeo = makeLatheProfile([
            [0, 0], [0.46 * S, 0.16 * S], [0.50 * S, 0.22 * S],
            [0.44 * S, 0.23 * S], [0.06 * S, 0.06 * S], [0, 0.05 * S]
        ], 14);
        const dishMesh = markNamedPart(makeMesh('pad_radar_dish', dishGeo, matConcrete));
        dishMesh.position.set(mastX + 0.56 * S, cabY + 0.62 * S, mastZ + 0.20 * S);
        dishMesh.rotation.set(1.18, 0.45, 0);
        animGroup.add(dishMesh);
        dishGeo.dispose();
        makeStrutBetween('pad_radar_arm', [mastX + 0.16 * S, cabY + 0.46 * S, mastZ + 0.08 * S], [mastX + 0.52 * S, cabY + 0.62 * S, mastZ + 0.18 * S], 0.05 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const sockY = pedTopY + L.mastH * 0.52;
        makeStrutBetween('pad_windsock_arm', [mastX - 0.16 * S, sockY, mastZ], [mastX - 0.86 * S, sockY + 0.12 * S, mastZ], 0.04 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        const sockPts = [
            [mastX - 0.84 * S, sockY + 0.10 * S, mastZ],
            [mastX - 1.32 * S, sockY - 0.02 * S, mastZ + 0.18 * S],
            [mastX - 1.82 * S, sockY - 0.18 * S, mastZ + 0.36 * S]
        ];
        const sockGeo = makeTaperedTube(sockPts, [0.18 * S, 0.13 * S, 0.08 * S], 12, 10);
        animGroup.add(markNamedPart(makeMesh('pad_windsock_cone', sockGeo, matWindsock)));
        sockGeo.dispose();

        const floodPoleGeo = makeRoundedBox(0.20 * S, 2.35 * S, 0.20 * S, 0.03 * S, 1, 2.5, 0.78);
        const floodHeadGeo = makeRoundedBox(0.56 * S, 0.28 * S, 0.32 * S, 0.04 * S, 2, 2.5);
        const floodLensGeo = makeRoundedBox(0.44 * S, 0.18 * S, 0.06 * S, 0.02 * S, 1, 2.5);
        const floodSpots = [
            [L.rApron * 0.74, -L.rApron * 0.58, -0.68],
            [-L.rApron * 0.74, L.rApron * 0.58, 2.45]
        ];
        for (const [fi, [fx, fz, fyaw]] of floodSpots.entries()) {
            const pole = makeMesh(`pad_flood_pole_${fi + 1}`, floodPoleGeo, matSteel);
            pole.position.set(fx, apronTopY + 1.12 * S, fz);
            const head = makeMesh(`pad_flood_head_${fi + 1}`, floodHeadGeo, matDarkMetal);
            head.position.set(fx, apronTopY + 2.30 * S, fz);
            head.rotation.set(0.38, fyaw, 0);
            const lens = makeMesh(`pad_flood_lens_${fi + 1}`, floodLensGeo, matGlow, false);
            lens.position.set(fx + Math.sin(fyaw) * 0.16 * S, apronTopY + 2.25 * S, fz + Math.cos(fyaw) * 0.16 * S);
            lens.rotation.set(0.38, fyaw, 0);
            animGroup.add(pole, head, lens);
        }
        floodPoleGeo.dispose();
        floodHeadGeo.dispose();
        floodLensGeo.dispose();

        addAutoCollider([mastPed, mastCol, cabBase], { name: 'col_pad_mast', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    addSocket('front_entry', animGroup, [0, 0.08 * S, rampEndZ + 0.25 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('beacon_fx', animGroup, beaconSocketPos, [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([foundMesh, apronMesh, mainDeck], { name: 'col_pad_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rampMesh, { name: 'col_pad_ramp', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}